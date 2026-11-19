"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./SamiChatIntegration.module.css";

const BOT_CONTAINER = "#anything-llm-embed-chat-container";
const CHAT_HISTORY = `${BOT_CONTAINER} #chat-history`;
const HANDOFF_MARKERS = ["🎧", "[[HANDOFF]]"] as const;
const ACTIVE_KEY = "listaso_zoho_active";
const WELCOMED_KEY = "listaso_chat_welcomed";
const OBSOLETE_HANDOFF_KEY = "listaso_handoff_seen";
const ACTIVE_TTL_MS = 2 * 60 * 60 * 1000;
const ZOHO_WIDGET_URL =
  "https://salesiq.zohopublic.com/widget?wc=siq4dcb6db877368403e1fee26f2556235b0945e5968cb0af6774a92b016fe0d274";
const ANYTHINGLLM_WIDGET_URL =
  "https://ai.listaso.com/embed/anythingllm-chat-widget.min.js";
// Short Sami audiologo (~2.2 s, brand kit 18 Nov 2026): the guidelines use it
// for notifications. Plays once per finished reply; "off" in localStorage
// under SOUND_KEY mutes it.
const REPLY_SOUND_URL = "/brand/sami/audio/sami-audiologo-corto.mp3";
const REPLY_SOUND_VOLUME = 0.45;
const SOUND_KEY = "listaso_sami_sound";
const ASSISTANT_MESSAGE = ".allm-anything-llm-assistant-message";
const LOADING_INDICATOR = ".allm-dot-falling";

type Language = "en" | "es";
type DialogState =
  | { kind: "none" }
  | { kind: "handoff"; language: Language }
  | { kind: "closed"; language: Language };

type ChatRuntime = {
  popupShown: boolean;
  setDialog: (dialog: DialogState) => void;
  previousFocus: HTMLElement | null;
  observer: MutationObserver | null;
  debounce: number | null;
  historyNode: Element | null;
  markerCount: number;
  replyCount: number;
  getActive: () => boolean;
  clearActive: () => void;
};

type SalesIqApi = {
  ready?: () => void;
  customfield?: {
    add: (field: {
      name: string;
      hint: string;
      required: "true" | "false";
      visibility: "online" | "offline" | "both";
    }) => void;
  };
  floatbutton?: { visible: (visibility: "show" | "hide") => void };
  floatwindow?: { visible: (visibility: "show" | "hide") => void };
  chat?: {
    close: (callback: () => void) => void;
    complete: (callback: () => void) => void;
  };
  visitor?: { question: (question: string) => void };
};

declare global {
  interface Window {
    $zoho?: { salesiq?: SalesIqApi };
    zohoIsReady?: boolean;
    __listasoSamiChatRuntime?: ChatRuntime;
  }
}

const copy = {
  en: {
    closedTitle: "Our team is away right now",
    closedBody:
      "We are available Monday to Friday, 8am to 8pm Eastern. Send us a message and we will get back to you.",
    email: "Support email",
    phone: "Phone",
    urgent: "Urgent issues after hours",
    close: "Close",
    handoffTitle: "Need a person?",
    handoffBody: "Would you like to chat with a live agent?",
    yes: "Talk to a live agent",
    no: "Not now",
  },
  es: {
    closedTitle: "Nuestro equipo está fuera de horario",
    closedBody:
      "Atendemos de lunes a viernes, 8am a 8pm (hora del Este). Escríbenos y te responderemos pronto.",
    email: "Correo de soporte",
    phone: "Teléfono",
    urgent: "Urgencias fuera de horario",
    close: "Cerrar",
    handoffTitle: "¿Necesitas hablar con una persona?",
    handoffBody: "¿Quieres chatear con un agente en vivo?",
    yes: "Hablar con un agente",
    no: "Ahora no",
  },
} satisfies Record<Language, Record<string, string>>;

function safeStorageGet(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage may be disabled; the chat itself can still work for this page.
  }
}

function currentLanguage(): Language {
  const pathIsSpanish = /^\/es(?:\/|$)/i.test(window.location.pathname);
  if (pathIsSpanish) return "es";

  const pageLanguage = document.documentElement.lang.toLowerCase();
  if (pageLanguage) return pageLanguage.startsWith("es") ? "es" : "en";

  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

let replyAudio: HTMLAudioElement | null = null;

/** Sami short audiologo when an answer finishes. Autoplay rules allow it after the visitor sends a message. */
function playReplySound() {
  if (safeStorageGet(SOUND_KEY) === "off") return;
  try {
    replyAudio ??= new Audio(REPLY_SOUND_URL);
    replyAudio.volume = REPLY_SOUND_VOLUME;
    replyAudio.currentTime = 0;
    void replyAudio.play().catch(() => {
      // Blocked or unavailable audio never affects the chat.
    });
  } catch {
    // Audio is optional.
  }
}

function countMarkers(text: string) {
  return HANDOFF_MARKERS.reduce(
    (count, marker) => count + text.split(marker).length - 1,
    0,
  );
}

function stripMarkers(text: string) {
  return HANDOFF_MARKERS.reduce(
    (cleaned, marker) => cleaned.split(marker).join(""),
    text,
  );
}

function getRecentTranscript() {
  const bot = document.querySelector<HTMLElement>(BOT_CONTAINER);
  const text = bot?.innerText ?? "";
  return stripMarkers(text).trim().slice(-1500);
}

function isTeamAvailable() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const dayNumber: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const hour = Number(values.hour) % 24;
  const day = dayNumber[values.weekday];

  return day >= 1 && day <= 5 && hour >= 8 && hour < 20;
}

function loadScript(src: string, id: string, attributes?: Record<string, string>) {
  // Called after hydration so the Zoho bridge is ready before its async widget
  // loads, while still allowing the first desktop visit to auto-open SAMI.
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  if (existing) return;

  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = true;
  for (const [name, value] of Object.entries(attributes ?? {})) {
    script.setAttribute(name, value);
  }
  script.onerror = () => {
    console.warn(`[SAMI chat] Could not load ${id}.`);
  };
  document.body.appendChild(script);
}

function openDialog(runtime: ChatRuntime, dialog: DialogState) {
  if (dialog.kind === "none") return;
  runtime.previousFocus = document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null;
  runtime.popupShown = true;
  runtime.setDialog(dialog);
}

function closeDialog(runtime: ChatRuntime, restoreFocus = true) {
  runtime.popupShown = false;
  runtime.setDialog({ kind: "none" });
  if (restoreFocus) runtime.previousFocus?.focus({ preventScroll: true });
  runtime.previousFocus = null;
}

function openZoho() {
  const salesiq = window.$zoho?.salesiq;
  if (!salesiq || !window.zohoIsReady) {
    window.location.href = "mailto:cs@listaso.com";
    return;
  }

  const transcript = getRecentTranscript();
  try {
    salesiq.floatbutton?.visible("show");
    salesiq.visitor?.question(
      `Escalated from AI assistant. Recent conversation:\n${transcript}`,
    );
    salesiq.floatwindow?.visible("show");
    safeStorageSet(ACTIVE_KEY, String(Date.now()));
    document.documentElement.dataset.samiZohoActive = "true";
    window.setTimeout(() => {
      const bot = document.querySelector<HTMLElement>(BOT_CONTAINER);
      if (bot) bot.style.display = "none";
    }, 400);
  } catch {
    window.location.href = "mailto:cs@listaso.com";
  }
}

function configureZoho(runtime: ChatRuntime) {
  window.$zoho = window.$zoho ?? {};
  window.$zoho.salesiq = window.$zoho.salesiq ?? {};
  window.$zoho.salesiq.ready = () => {
    window.zohoIsReady = true;
    const salesiq = window.$zoho?.salesiq;

    try {
      salesiq?.customfield?.add({
        name: "Company",
        hint: "Enter your Company Name",
        required: "true",
        visibility: "both",
      });

      if (runtime.getActive()) {
        salesiq?.floatbutton?.visible("show");
        salesiq?.floatwindow?.visible("show");
      } else {
        salesiq?.floatbutton?.visible("hide");
      }

      const returnToBot = () => {
        salesiq?.floatwindow?.visible("hide");
        salesiq?.floatbutton?.visible("hide");
        const bot = document.querySelector<HTMLElement>(BOT_CONTAINER);
        if (bot) bot.style.display = "";
        closeDialog(runtime, false);
        runtime.clearActive();
      };

      salesiq?.chat?.close(returnToBot);
      salesiq?.chat?.complete(returnToBot);
    } catch {
      // SalesIQ may expose some optional methods only for certain widget states.
    }
  };
}

function startRuntime(runtime: ChatRuntime) {
  try {
    window.sessionStorage.removeItem(OBSOLETE_HANDOFF_KEY);
  } catch {
    // This key was used by an older handoff counter and is no longer needed.
  }

  if (runtime.getActive()) {
    document.documentElement.dataset.samiZohoActive = "true";
  }

  const snapshotHistory = () => {
    const history = document.querySelector<HTMLElement>(CHAT_HISTORY);
    if (history !== runtime.historyNode) {
      runtime.historyNode = history;
      runtime.markerCount = countMarkers(history?.innerText ?? "");
      // Restored or reopened history sets the baseline without a sound.
      runtime.replyCount = history?.querySelectorAll(ASSISTANT_MESSAGE).length ?? 0;
      return;
    }
    if (!history) return;

    const replies = history.querySelectorAll(ASSISTANT_MESSAGE).length;
    if (replies > runtime.replyCount && !history.querySelector(LOADING_INDICATOR)) {
      runtime.replyCount = replies;
      playReplySound();
    } else if (replies < runtime.replyCount) {
      runtime.replyCount = replies;
    }

    const nextCount = countMarkers(history.innerText ?? "");
    if (nextCount > runtime.markerCount && !runtime.popupShown) {
      window.setTimeout(() => {
        if (runtime.popupShown) return;
        const language = currentLanguage();
        openDialog(
          runtime,
          isTeamAvailable()
            ? { kind: "handoff", language }
            : { kind: "closed", language },
        );
      }, 900);
    }
    runtime.markerCount = nextCount;
  };

  runtime.observer = new MutationObserver(() => {
    if (document.querySelector(CHAT_HISTORY) !== runtime.historyNode) {
      snapshotHistory();
      return;
    }
    if (runtime.debounce !== null) window.clearTimeout(runtime.debounce);
    runtime.debounce = window.setTimeout(snapshotHistory, 200);
  });
  runtime.observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  configureZoho(runtime);
  loadScript(ZOHO_WIDGET_URL, "zsiqscript");

  const welcomed = safeStorageGet(WELCOMED_KEY);
  const openOnLoad = !welcomed && window.innerWidth >= 768;
  const attributes: Record<string, string> = {
    "data-embed-id": "014dc44d-ec8e-40da-bced-497a2947805a",
    "data-base-api-url": "https://ai.listaso.com/api/embed",
    "data-assistant-name": "Sami",
    // Header: horizontal light-background lockup; avatar: isotype (manual v1.0).
    "data-brand-image-url": "/brand/sami/sami-logo-horizontal-fondo-claro.svg",
    "data-assistant-icon": "/brand/sami/sami-isotipo.svg",
    "data-greeting": currentLanguage() === "es"
      ? "¡Hola! Soy Sami, ¿en qué le puedo ayudar?"
      : "Hi! I'm Sami, how can I help?",
    "data-default-messages":
      "I need more info on Inventory App, What ERP's is it compatible with?, Ask me anything",
    "data-no-sponsor": "false",
    "data-button-color": "#02090D",
    // Sami skin (src/styles/sami-chat-widget.css): Marino user bubbles,
    // white assistant cards.
    "data-user-bg-color": "#0B2540",
    "data-assistant-bg-color": "#FFFFFF",
    "data-position": "bottom-right",
    "data-sponsor-text": "Powered by Listaso AI",
    "data-sponsor-link": "https://listaso.com",
  };

  if (openOnLoad) {
    attributes["data-open-on-load"] = "on";
    safeStorageSet(WELCOMED_KEY, String(Date.now()));
  }

  loadScript(
    ANYTHINGLLM_WIDGET_URL,
    "listaso-anythingllm-chat-widget",
    attributes,
  );
}

export function SamiChatIntegration() {
  const [dialog, setDialog] = useState<DialogState>({ kind: "none" });
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let runtime = window.__listasoSamiChatRuntime;
    if (runtime) {
      runtime.setDialog = setDialog;
      return;
    }

    runtime = {
      popupShown: false,
      setDialog,
      previousFocus: null,
      observer: null,
      debounce: null,
      historyNode: null,
      markerCount: 0,
      replyCount: 0,
      getActive: () => {
        const timestamp = Number(safeStorageGet(ACTIVE_KEY) ?? 0);
        return timestamp > 0 && Date.now() - timestamp < ACTIVE_TTL_MS;
      },
      clearActive: () => {
        try {
          window.localStorage.removeItem(ACTIVE_KEY);
        } catch {
          // The UI can still reset if storage is disabled.
        }
        delete document.documentElement.dataset.samiZohoActive;
      },
    };
    window.__listasoSamiChatRuntime = runtime;
    startRuntime(runtime);
  }, []);

  useEffect(() => {
    if (dialog.kind === "none") return;
    const firstAction = dialogRef.current?.querySelector<HTMLElement>(
      "button, a[href]",
    );
    firstAction?.focus();
  }, [dialog]);

  if (dialog.kind === "none") {
    return null;
  }

  const runtime = window.__listasoSamiChatRuntime;
  const language = dialog.language;
  const text = copy[language];
  const isHandoff = dialog.kind === "handoff";

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (runtime) closeDialog(runtime);
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      "button, a[href]",
    );
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div
      className={styles.overlay}
      data-surface="sami"
      onPointerDown={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      onTouchStart={(event) => event.stopPropagation()}
      onClick={(event) => event.stopPropagation()}
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sami-chat-dialog-title"
        aria-describedby="sami-chat-dialog-description"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <h2 className={styles.title} id="sami-chat-dialog-title">
          {isHandoff ? text.handoffTitle : text.closedTitle}
        </h2>
        <p className={styles.body} id="sami-chat-dialog-description">
          {isHandoff ? text.handoffBody : text.closedBody}
        </p>

        {dialog.kind === "closed" && (
          <ul className={styles.contactList}>
            <li>
              {text.email}: <a href="mailto:cs@listaso.com">cs@listaso.com</a>
            </li>
            <li>
              {text.phone}: <a href="tel:+13059127770">+1 305-912-7770</a>
            </li>
            <li>
              {text.urgent}: <a href="mailto:sos@listaso.com">sos@listaso.com</a>
            </li>
          </ul>
        )}

        <div className={styles.actions}>
          {isHandoff ? (
            <>
              <button
                className={styles.button}
                type="button"
                onClick={() => {
                  if (runtime) closeDialog(runtime, false);
                  openZoho();
                }}
              >
                {text.yes}
              </button>
              <button
                className={styles.secondaryButton}
                type="button"
                onClick={() => runtime && closeDialog(runtime)}
              >
                {text.no}
              </button>
            </>
          ) : (
            <button
              className={styles.button}
              type="button"
              onClick={() => runtime && closeDialog(runtime)}
            >
              {text.close}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

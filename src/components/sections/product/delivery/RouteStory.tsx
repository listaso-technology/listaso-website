"use client";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons/Icon";
import { cx } from "@/lib/utils/cx";
import styles from "./WhyItMatters.module.css";

type Stop = { customer: string; status: string; state: "done" | "next" };

type RouteStoryProps = {
  checks: readonly string[];
  route: { label: string; title: string; stops: readonly Stop[] };
  /** Benefit index → stop index it illustrates. */
  links: readonly number[];
  photo: ReactNode;
};

/** Truck travel time (matches the CSS transition), dwell per stop, longer dwell on the last stop, fade before restarting. */
const TRAVEL = 850;
const DWELL = 1300;
const HOLD = 2200;
const RESET = 450;

/**
 * Benefits + the day's route as one story. While the route is on screen a
 * truck travels the timeline in a loop, stopping centred on each stop's
 * marker (positions are measured, so they hold at any text wrap); each stop
 * it reaches is marked and the benefit it illustrates lights up. Hovering a
 * benefit highlights its stop. Off screen or in a hidden tab the loop pauses.
 * Reduced motion: final state, no loop. The route card keeps its role="img"
 * label; the benefits list is plain text.
 */
export function RouteStory({ checks, route, links, photo }: RouteStoryProps) {
  // Observe the visual: on desktop the story wrapper is `display: contents` (no box).
  const visualRef = useRef<HTMLDivElement>(null);
  const stopsRef = useRef<HTMLSpanElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const last = route.stops.length - 1;
  // Before hydration and with reduced motion, the route shows its final state.
  // `target`: where the truck is heading; `reached`: stops marked (on arrival).
  const [target, setTarget] = useState(last);
  const [reached, setReached] = useState(last);
  const [resetting, setResetting] = useState(false);
  const [centers, setCenters] = useState<number[]>([]);
  const [focusStop, setFocusStop] = useState<number | null>(null);

  const measure = useCallback(() => {
    // Layout offsets (not bounding boxes) so the focus scale never shifts them:
    // dot → its .stop (position: relative) → .stops (position: relative).
    setCenters(
      dotRefs.current.map((dot) => {
        const stop = dot?.offsetParent as HTMLElement | null;
        return dot && stop ? stop.offsetTop + dot.offsetTop + dot.offsetHeight / 2 : 0;
      }),
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const stops = stopsRef.current;
    if (!stops || !("ResizeObserver" in window)) return;
    const observer = new ResizeObserver(measure);
    observer.observe(stops);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    const root = visualRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    let timer = 0;
    let visible = false;
    let step = -1;

    const schedule = (fn: () => void, delay: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(fn, delay);
    };

    const tick = () => {
      if (!visible || document.hidden) return;
      if (step < last) {
        // Move the truck; mark the stop and light its benefit only on arrival.
        step += 1;
        const current = step;
        setResetting(false);
        setTarget(current);
        schedule(() => {
          setReached(current);
          schedule(tick, current === last ? HOLD : DWELL);
        }, current === 0 ? 120 : TRAVEL);
        return;
      }
      // End of the route: fade the truck out, jump back to the start, go again.
      setResetting(true);
      schedule(() => {
        step = -1;
        setTarget(-1);
        setReached(-1);
        schedule(tick, RESET);
      }, RESET);
    };

    const frame = window.requestAnimationFrame(() => {
      setTarget(-1);
      setReached(-1);
      setResetting(true);
    });

    const resume = () => {
      if (visible && !document.hidden) schedule(tick, 400);
      else window.clearTimeout(timer);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        resume();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    document.addEventListener("visibilitychange", resume);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [last]);

  // The stop in focus: hovered benefit first, otherwise the truck's position.
  const highlighted = focusStop ?? reached;
  const first = centers[0] ?? 0;
  const end = centers[last] ?? 0;
  const at = centers[Math.max(0, target)] ?? first;
  const fill = end > first && target >= 0 ? (at - first) / (end - first) : 0;

  return (
    <div className={styles.story}>
      <ul className={styles.checks}>
        {checks.map((check, index) => {
          const stop = links[index];
          const lit = stop !== undefined && stop <= reached;
          return (
            <li
              key={check}
              className={cx(styles.check, lit && styles.checkLit, focusStop === stop && styles.checkFocus)}
              onPointerEnter={(event) => event.pointerType === "mouse" && setFocusStop(stop ?? null)}
              onPointerLeave={() => setFocusStop(null)}
            >
              <span aria-hidden="true" className={styles.checkIcon}>
                <Icon name="check" size={16} />
              </span>
              {check}
            </li>
          );
        })}
      </ul>

      <div ref={visualRef} className={styles.visual}>
        <figure className={styles.photo}>{photo}</figure>

        <div role="img" aria-label={route.label} data-theme="light" className={styles.route}>
          <span aria-hidden="true" className={styles.routeTitle}>
            <Icon name="route" size={16} />
            {route.title}
          </span>
          <span
            ref={stopsRef}
            aria-hidden="true"
            className={styles.stops}
            style={
              {
                "--track-start": `${first}px`,
                "--track-length": `${Math.max(0, end - first)}px`,
                "--fill": fill,
                "--truck-y": `${at}px`,
              } as CSSProperties
            }
          >
            <span className={styles.track}>
              <span className={styles.trackFill} />
            </span>
            <span className={cx(styles.truck, (target < 0 || resetting) && styles.truckHidden)}>
              <Icon name="truck" size={16} />
            </span>
            {route.stops.map((stop, index) => (
              <span
                key={stop.customer}
                className={cx(
                  styles.stop,
                  index <= reached && styles.stopReached,
                  stop.state === "next" && styles.stopNext,
                  index === highlighted && styles.stopFocus,
                )}
              >
                <span
                  ref={(node) => {
                    dotRefs.current[index] = node;
                  }}
                  className={styles.stopDot}
                >
                  {stop.state === "done" ? <Icon name="check" size={16} /> : null}
                </span>
                <span className={styles.stopText}>
                  <span className={styles.stopName}>{stop.customer}</span>
                  <span className={styles.stopStatus}>{stop.status}</span>
                </span>
              </span>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

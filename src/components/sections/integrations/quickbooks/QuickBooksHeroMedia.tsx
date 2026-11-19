import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { quickBooksCertified, quickBooksCredential, systemPageCopy, type IntegrationSystem } from "@/content/integrations/systems";
import { QuickBooksRatingChip } from "../SystemExtras";
import { Direction } from "../SyncTable";
import { QuickBooksConnection } from "./QuickBooksConnection";
import styles from "./QuickBooksHeroMedia.module.css";

/** Short rows read better in the hero; the full list is in the sync section. */
const HERO_ROW_LIMIT = 5;
const HERO_ROW_MAX_LENGTH = 48;

/**
 * Server-rendered preview and credential. Only the logo connection requires
 * browser animation; approved sync rows, editions and rating stay in HTML.
 */
export function QuickBooksHeroMedia({ system }: { system: IntegrationSystem }) {
  const rows = system.sync.filter((row) => row.item.length <= HERO_ROW_MAX_LENGTH).slice(0, HERO_ROW_LIMIT);

  return (
    <div data-reveal="media" className={styles.stage}>
      <svg aria-hidden="true" viewBox="0 0 400 400" className={styles.rings} focusable="false">
        <circle cx="200" cy="200" r="196" />
        <circle cx="200" cy="200" r="150" />
        <circle cx="200" cy="200" r="104" />
      </svg>
      <span aria-hidden="true" className={styles.glow} />

      <QuickBooksConnection label={systemPageCopy.exampleLabel(system.name)} />

      <div className={styles.details}>
        <div aria-label={systemPageCopy.exampleLabel(system.name)} data-theme="light" className={styles.card}>
          <span className={styles.head}>
            <span className={styles.headTitle}>{systemPageCopy.exampleTitle}</span>
            <span className={styles.status}>
              <Icon name="check" size={16} />
              {systemPageCopy.exampleStatus}
            </span>
          </span>

          <span className={styles.rows}>
            {rows.map((row) => (
              <span key={row.item} className={styles.row}>
                <span className={styles.rowDot} />
                <span className={styles.rowItem}>{row.item}</span>
                <span className={styles.rowDirection}>
                  <Direction direction={row.direction} name={system.name} />
                </span>
              </span>
            ))}
          </span>
        </div>

        <div data-theme="light" className={styles.credential}>
          <Image src={quickBooksCredential.image} alt="" width={quickBooksCredential.width} height={quickBooksCredential.height} className={styles.credentialImage} />
          <div className={styles.credentialCopy}>
            <p className={styles.credentialEdition}>{quickBooksCredential.edition}</p>
            <p className={styles.credentialTitle}>{quickBooksCredential.title}</p>
            <a href="#certified-title" className={styles.credentialLink}>{quickBooksCertified.eyebrow} <span aria-hidden="true">↗</span></a>
          </div>
        </div>

      </div>
      <div data-theme="light" className={styles.editions}>
        {quickBooksCertified.listings.map((listing) => (
          <a key={listing.href} href={listing.href} target="_blank" rel="noopener noreferrer" className={styles.edition} data-analytics-event="external_appstore_click" data-analytics-label={listing.label}>
            <Icon name="success" size={16} />
            {listing.label}
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </div>

      <QuickBooksRatingChip />
    </div>
  );
}

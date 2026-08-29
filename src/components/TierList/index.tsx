import clsx from 'clsx';
import {useState} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

/** A single entry on a tier list. */
export interface TierItem {
  /** Chicken / skill / item name — shown as the card title. */
  name: string;
  /** Tier label used for grouping, e.g. 'S', 'A', 'B' or 'Secret', 'Cosmic'. */
  tier: string;
  /** Optional description rendered inside the card. */
  description?: string;
  /** Set to true if this item is part of the current meta build. */
  highlight?: boolean;
}

export interface TierListProps {
  /** All items to display. */
  items: TierItem[];
  /**
   * Tier order from strongest to weakest, e.g. ['S','A','B','C','D'].
   * Items whose tier is not in this list are still rendered,
   * grouped last with a neutral style.
   */
  tierOrder: string[];
}

export default function TierList({
  items,
  tierOrder,
}: TierListProps): ReactNode {
  const [query, setQuery] = useState('');

  // Real-time filter by name, case-insensitive.
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? items.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    : items;

  // Group items per tier without changing the order inside each group.
  const groups = new Map<string, TierItem[]>();
  for (const item of filtered) {
    const canonicalLabel =
      tierOrder.find((t) => t.toLowerCase() === item.tier.toLowerCase()) ??
      item.tier;
    const bucket = groups.get(canonicalLabel);
    if (bucket) {
      bucket.push(item);
    } else {
      groups.set(canonicalLabel, [item]);
    }
  }

  // Sort groups according to tierOrder; unlisted groups are pushed to the bottom.
  const orderedLabels = [
    ...tierOrder.filter((label) => groups.has(label)),
    ...Array.from(groups.keys()).filter((label) => !tierOrder.includes(label)),
  ];

  const getBadgeClassName = (label: string): string | undefined =>
    styles[`badge${label.toUpperCase()}`] ?? styles.badgeFallback;

  return (
    <section className={styles.wrapper}>
      {/* The search box only needs to appear when there are items to search. */}
      {items.length > 0 && (
        <input
          type="search"
          className={styles.searchInput}
          placeholder="🔎 Search by name…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search items in the tier list"
        />
      )}

      {items.length === 0 ? (
        // The items array is empty from the start — not a search filter result.
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🥚
          </p>
          <p className={styles.emptyTitle}>No data yet</p>
          <p className={styles.emptyHint}>
            There is nothing to show in this tier list yet — stay tuned for the
            next update!
          </p>
        </div>
      ) : filtered.length === 0 ? (
        // There are items, but the search filter matched nothing.
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🐔💨
          </p>
          <p className={styles.emptyTitle}>Nothing found</p>
          <p className={styles.emptyHint}>
            The chicken ran off again! Try a different keyword or clear the
            search box.
          </p>
        </div>
      ) : (
        orderedLabels.map((label) => {
          const groupItems = groups.get(label)!;
          return (
            <div className={styles.group} key={label}>
              <div className={styles.groupHeader}>
                <span
                  className={clsx(styles.badge, getBadgeClassName(label))}
                  aria-hidden="true">
                  {label}
                </span>
                <h3 className={styles.groupTitle}>Tier {label}</h3>
                <span className={styles.groupCount}>
                  {groupItems.length}{' '}
                  {groupItems.length === 1 ? 'item' : 'items'}
                </span>
              </div>
              <div className={styles.grid}>
                {groupItems.map((item, index) => (
                  <article
                    key={`${label}-${index}-${item.name}`}
                    className={clsx(
                      styles.card,
                      item.highlight && styles.cardHighlighted,
                    )}>
                    {item.highlight && (
                      <span className={styles.metaBadge}>🔥 Meta Build</span>
                    )}
                    <h4 className={styles.cardName}>{item.name}</h4>
                    {item.description && (
                      <p className={styles.cardDescription}>
                        {item.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}

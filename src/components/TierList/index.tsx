import clsx from 'clsx';
import {useState} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

/** Satu entri pada tier list. */
export interface TierItem {
  /** Nama ayam / skill / item — ditampilkan sebagai judul kartu. */
  name: string;
  /** Label tier untuk pengelompokan, misal 'S', 'A', 'B'. */
  tier: string;
  /** Deskripsi opsional yang ditampilkan di dalam kartu. */
  description?: string;
  /** Tandai true jika item ini bagian dari build meta saat ini. */
  highlight?: boolean;
}

export interface TierListProps {
  /** Daftar semua item yang akan ditampilkan. */
  items: TierItem[];
  /**
   * Urutan tier dari terkuat ke terlemah, misal ['S','A','B','C','D'].
   * Item yang tier-nya tidak ada di daftar ini tetap dirender,
   * dikelompokkan paling belakang memakai style netral.
   */
  tierOrder: string[];
}

export default function TierList({
  items,
  tierOrder,
}: TierListProps): ReactNode {
  const [query, setQuery] = useState('');

  // Filter real-time berdasarkan nama, case-insensitive.
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = normalizedQuery
    ? items.filter((item) => item.name.toLowerCase().includes(normalizedQuery))
    : items;

  // Kelompokkan item per tier tanpa mengubah urutan di dalam kelompok.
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

  // Urutkan kelompok sesuai tierOrder; kelompok tak terdaftar dibuang ke bawah.
  const orderedLabels = [
    ...tierOrder.filter((label) => groups.has(label)),
    ...Array.from(groups.keys()).filter((label) => !tierOrder.includes(label)),
  ];

  const getBadgeClassName = (label: string): string | undefined =>
    styles[`badge${label.toUpperCase()}`] ?? styles.badgeFallback;

  return (
    <section className={styles.wrapper}>
      {/* Kolom pencarian hanya perlu tampil jika ada item untuk dicari. */}
      {items.length > 0 && (
        <input
          type="search"
          className={styles.searchInput}
          placeholder="🔎 Cari nama…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Cari item dalam tier list"
        />
      )}

      {items.length === 0 ? (
        // Array items memang kosong dari awal — bukan hasil filter pencarian.
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🥚
          </p>
          <p className={styles.emptyTitle}>Data masih kosong</p>
          <p className={styles.emptyHint}>
            Belum ada item yang bisa ditampilkan di tier list ini — nantikan
            pembaruan berikutnya!
          </p>
        </div>
      ) : filtered.length === 0 ? (
        // Ada item, tapi hasil filter pencarian tidak menemukan apa pun.
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🐔💨
          </p>
          <p className={styles.emptyTitle}>Tidak ditemukan</p>
          <p className={styles.emptyHint}>
            Ayamnya kabur lagi! Coba kata kunci lain atau kosongkan kotak
            pencarian.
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
                  {groupItems.length} item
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

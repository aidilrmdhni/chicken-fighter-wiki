import clsx from 'clsx';
import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

/** One chicken entry, mirroring src/data/chickens.json. */
export interface ChickenEntry {
  name: string;
  tier: string;
  foundIn: string;
  lays: string | null;
  skill: string | null;
  skillDesc: string | null;
}

/** Rarity tiers ordered from the hardest to obtain to the easiest. */
export const CHICKEN_TIERS = [
  'Secret',
  'Cosmic',
  'Celestial',
  'Divine',
  'Mythic',
  'Legendary',
  'Epic',
  'Rare',
  'Uncommon',
  'Common',
] as const;

interface ChickenTableProps {
  chickens: ChickenEntry[];
}

const getTierClassName = (tier: string): string | undefined =>
  styles[`tier${tier.replace(/\s+/g, '')}`] ?? styles.tierFallback;

export default function ChickenTable({chickens}: ChickenTableProps): ReactNode {
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<string>('All');

  // Number of chickens per tier, used for the filter option labels.
  const tierCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const chicken of chickens) {
      counts.set(chicken.tier, (counts.get(chicken.tier) ?? 0) + 1);
    }
    return counts;
  }, [chickens]);

  // Real-time filter by keyword (name, skill, sources) and tier, case-insensitive.
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      chickens.filter((chicken) => {
        if (tier !== 'All' && chicken.tier !== tier) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return [
          chicken.name,
          chicken.foundIn,
          chicken.lays ?? '',
          chicken.skill ?? '',
        ].some((value) => value.toLowerCase().includes(normalizedQuery));
      }),
    [chickens, tier, normalizedQuery],
  );

  return (
    <section className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="🔎 Search name, skill, or egg…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search chickens"
        />
        <select
          className={styles.tierSelect}
          value={tier}
          onChange={(event) => setTier(event.target.value)}
          aria-label="Filter chickens by tier">
          <option value="All">All tiers ({chickens.length})</option>
          {CHICKEN_TIERS.filter((t) => tierCounts.has(t)).map((t) => (
            <option key={t} value={t}>
              {t} ({tierCounts.get(t)})
            </option>
          ))}
        </select>
      </div>

      <p className={styles.resultCount} role="status">
        Showing {filtered.length} of {chickens.length} chickens
      </p>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🐔💨
          </p>
          <p className={styles.emptyTitle}>No chickens found</p>
          <p className={styles.emptyHint}>
            Try a different keyword, or reset the tier filter and search box.
          </p>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Tier</th>
                <th scope="col">Found In</th>
                <th scope="col">Lays</th>
                <th scope="col">Skill</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((chicken) => (
                <tr key={chicken.name}>
                  <td className={styles.nameCell}>{chicken.name}</td>
                  <td>
                    <span
                      className={clsx(
                        styles.tierBadge,
                        getTierClassName(chicken.tier),
                      )}>
                      {chicken.tier}
                    </span>
                  </td>
                  <td>{chicken.foundIn}</td>
                  <td>{chicken.lays ?? '—'}</td>
                  <td>
                    {chicken.skill ? (
                      <>
                        {chicken.skill}
                        {chicken.skillDesc && (
                          <span className={styles.skillDesc}>
                            {chicken.skillDesc}
                          </span>
                        )}
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

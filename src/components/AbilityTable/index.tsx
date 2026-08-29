import clsx from 'clsx';
import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

/** One ability entry, mirroring src/data/abilities.json. */
export interface AbilityEntry {
  name: string;
  chicken: string;
  type: string;
  totalDamage: string;
  castTime: string;
  effects: string;
}

interface AbilityTableProps {
  abilities: AbilityEntry[];
}

const getTypeClassName = (type: string): string | undefined =>
  styles[`type${type.toLowerCase()}`] ?? undefined;

export default function AbilityTable({abilities}: AbilityTableProps): ReactNode {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string>('All');

  // Ability types present in the data (Melee, Ranged), used for the filter.
  const types = useMemo(
    () => Array.from(new Set(abilities.map((ability) => ability.type))),
    [abilities],
  );

  // Real-time filter by keyword (name, owner, effects) and type, case-insensitive.
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      abilities.filter((ability) => {
        if (type !== 'All' && ability.type !== type) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return [ability.name, ability.chicken, ability.effects].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      }),
    [abilities, type, normalizedQuery],
  );

  return (
    <section className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="🔎 Search ability, chicken, or effect…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search abilities"
        />
        <select
          className={styles.typeSelect}
          value={type}
          onChange={(event) => setType(event.target.value)}
          aria-label="Filter abilities by type">
          <option value="All">All types ({abilities.length})</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t} ({abilities.filter((ability) => ability.type === t).length})
            </option>
          ))}
        </select>
      </div>

      <p className={styles.resultCount} role="status">
        Showing {filtered.length} of {abilities.length} abilities
      </p>

      {filtered.length === 0 ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyEmoji} aria-hidden="true">
            🐔💨
          </p>
          <p className={styles.emptyTitle}>No abilities found</p>
          <p className={styles.emptyHint}>
            Try a different keyword, or reset the type filter and search box.
          </p>
        </div>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Ability</th>
                <th scope="col">Chicken</th>
                <th scope="col">Type</th>
                <th scope="col">Total Damage</th>
                <th scope="col">Cast Time</th>
                <th scope="col">Effects</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ability) => (
                <tr key={`${ability.name}-${ability.chicken}`}>
                  <td className={styles.nameCell}>{ability.name}</td>
                  <td>{ability.chicken}</td>
                  <td>
                    <span
                      className={clsx(
                        styles.typeBadge,
                        getTypeClassName(ability.type),
                      )}>
                      {ability.type}
                    </span>
                  </td>
                  <td className={styles.damageCell}>{ability.totalDamage}</td>
                  <td className={styles.nowrapCell}>{ability.castTime}</td>
                  <td className={styles.effectsCell}>{ability.effects}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

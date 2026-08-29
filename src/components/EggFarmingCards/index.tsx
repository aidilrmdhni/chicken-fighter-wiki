import clsx from 'clsx';
import {useMemo} from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

/** One egg farming entry, mirroring src/data/eggs-farming-guide.json. */
export interface EggFarmingEntry {
  egg: string;
  chainSummary: string;
  bestFarmer: string;
  bestRate: string;
}

interface EggFarmingCardsProps {
  eggs: EggFarmingEntry[];
}

/** Split a chain summary on '->' into trimmed, non-empty steps. */
function splitChainSteps(chainSummary: string): string[] {
  return chainSummary
    .split('->')
    .map((step) => step.trim())
    .filter((step) => step.length > 0);
}

export default function EggFarmingCards({
  eggs,
}: EggFarmingCardsProps): ReactNode {
  // Pre-split every chain summary into steps once per data change.
  const cards = useMemo(
    () =>
      eggs.map((entry) => ({
        entry,
        steps: splitChainSteps(entry.chainSummary),
      })),
    [eggs],
  );

  return (
    <div className={styles.wrapper}>
      {cards.map(({entry, steps}) => (
        <article key={entry.egg} className={styles.card}>
          <h3 className={styles.cardTitle}>
            <span aria-hidden="true">🥚</span> {entry.egg}
          </h3>

          <p className={styles.chainLabel}>Farming chain</p>
          <ol className={styles.chain}>
            {steps.map((step, index) => (
              <li className={styles.chainStep} key={`${entry.egg}-${index}`}>
                <span aria-hidden="true" className={styles.stepEmoji}>
                  {step.endsWith('Egg') ? '🥚' : '🐔'}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className={styles.highlights}>
            <div className={clsx(styles.highlight, styles.highlightFarmer)}>
              <span className={styles.highlightLabel}>👑 Best Farmer</span>
              <span className={styles.highlightValue}>{entry.bestFarmer}</span>
            </div>
            <div className={clsx(styles.highlight, styles.highlightRate)}>
              <span className={styles.highlightLabel}>📈 Best Rate</span>
              <span className={styles.highlightValue}>{entry.bestRate}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

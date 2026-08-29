import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  emoji: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Characters',
    emoji: '🐔',
    description: (
      <>Browse the full roster — stats, native skills, and how to obtain every collectible chicken in the game.</>
    ),
  },
  {
    title: 'Abilities',
    emoji: '⚔️',
    description: (
      <>Look up every combat ability with its total damage, cast time, and full effect breakdown.</>
    ),
  },
  {
    title: 'Tier List',
    emoji: '🏆',
    description: (
      <>Check the latest rankings of chickens and skills to build a winning battle strategy.</>
    ),
  },
  {
    title: 'Guides',
    emoji: '📖',
    description: (
      <>Follow complete guides, from beginner basics to advanced strategies for veteran fighters.</>
    ),
  },
];

function Feature({title, emoji, description}: FeatureItem) {
  return (
    <div className={clsx('col col--3')}>
      <div className="text--center">
        <span className={styles.featureEmoji} role="img" aria-label={title}>
          {emoji}
        </span>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

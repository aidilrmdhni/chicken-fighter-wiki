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
    title: 'Karakter',
    emoji: '🐔',
    description: (
      <>Pelajari statistik, kemampuan khusus, dan cara mendapatkan setiap karakter ayam yang bisa kamu kumpulkan.</>
    ),
  },
  {
    title: 'Item',
    emoji: '🎒',
    description: (
      <>Cari tahu fungsi setiap item dan mana yang paling berguna untuk memperkuat ayammu dalam pertarungan.</>
    ),
  },
  {
    title: 'Tier List',
    emoji: '🏆',
    description: (
      <>Lihat peringkat terbaru karakter dan item terbaik untuk menyusun strategi pertarungan yang menang.</>
    ),
  },
  {
    title: 'Panduan',
    emoji: '📖',
    description: (
      <>Ikuti panduan lengkap mulai dari langkah awal untuk pemula hingga strategi lanjutan bagi petarung ahli.</>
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

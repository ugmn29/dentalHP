import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './OrthodonticsGuide.module.css';

const destinations = [
  {
    href: '/orthodontics/teens',
    title: '中学生・高校生のお子さまの矯正',
    description: '健康な永久歯を抜かずに治療する当院の方針と、成長期に大切なお口の習慣について。',
    image: '/images/pages/orthodontics/teens/guide-family.webp',
    position: '50% 55%',
  },
  {
    href: '/orthodontics/non-extraction',
    title: '歯を抜くと言われて迷っている方へ',
    description: '歯を残すために検討できる4つの方法と、他院で抜歯を提案されたときのご相談の流れ。',
    image: '/images/pages/orthodontics/non-extraction/guide-aligner.webp',
    position: '50% 76%',
  },
];

export function OrthodonticsLinks({
  compact = false,
  onSelect,
}: {
  compact?: boolean;
  onSelect?: () => void;
}) {
  return (
    <nav className={compact ? styles.menu : styles.cards} aria-label="歯並びのご相談">
      {compact && <p className={styles.menuHeading}>歯並びのご相談</p>}
      {destinations.map(({ href, title, description, image, position }) => (
        <Link href={href} key={href} className={styles.link} prefetch={false} onClick={onSelect}>
          <div className={styles.photo}>
            <Image src={image} alt="" width={1254} height={1254} fetchPriority="low" style={{ objectPosition: position }} />
          </div>
          <div className={styles.details}>
            {compact ? <span>{title}</span> : <h3>{title}</h3>}
            {!compact && <p>{description}</p>}
          </div>
          <span className={styles.arrow} aria-hidden="true"><ArrowRight strokeWidth={1.5} /></span>
        </Link>
      ))}
    </nav>
  );
}

export function OrthodonticsGuide() {
  return (
    <section className={styles.guide} id="orthodontics-guide" aria-labelledby="guide-title">
      <p className={styles.eyebrow} aria-hidden="true">ORTHODONTICS</p>
      <h2 id="guide-title">歯並びのご相談</h2>
      <OrthodonticsLinks />
    </section>
  );
}

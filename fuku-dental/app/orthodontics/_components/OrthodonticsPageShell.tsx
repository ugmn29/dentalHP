import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import styles from './page-shell.module.css';

export default function OrthodonticsPageShell({
  path,
  label,
  children,
}: {
  path: string;
  label: string;
  children: ReactNode;
}) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://fshika.com' },
      { '@type': 'ListItem', position: 2, name: '矯正歯科', item: 'https://fshika.com/orthodontics' },
      { '@type': 'ListItem', position: 3, name: label, item: `https://fshika.com${path}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <a href="#orthodontics-main" className={styles.skipLink}>本文へ移動</a>
      <Header />
      <main id="orthodontics-main">{children}</main>
      <div className={styles.footer}><Footer /></div>
    </>
  );
}

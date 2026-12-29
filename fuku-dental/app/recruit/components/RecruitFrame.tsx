import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { clinic } from '@/data/clinic';
import icon from '../../icon.png';
import { guidePath, jobPath, guideTitle, guides, guideHref, type Guide } from '../guide/catalog';
import { dh } from '../hygienist';
import s from '../hiring.module.css';
import g from '../guide/editorial.module.css';

type Photo = { src: string; alt: string };
export function pageMeta(path: string, name: string, description: string, photo: Photo, article = false): Metadata {
  const title = name + '｜' + clinic.name;
  const url = clinic.url + path;
  const images = [{ url: encodeURI(clinic.url + photo.src), alt: photo.alt }];
  return {
    title, description, keywords: null,
    alternates: { canonical: url },
    openGraph: { title, description, url, images, siteName: clinic.name, locale: 'ja_JP', type: article ? 'article' : 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export const publisher = {
  '@type': 'Dentist', '@id': clinic.url + '/#dentist', name: clinic.name, url: clinic.url,
};

export function RecruitFrame({ path, title, schema, children, pageStyle }: {
  path: string; title: string; schema: Record<string, unknown>; children: ReactNode; pageStyle?: string;
}) {
  const isJob = path === jobPath;
  const crumbs = [
    ['ホーム', '/'], ['採用情報', '/recruit'],
    ...(!isJob && path !== guidePath ? [[guideTitle, guidePath]] : []),
    [title, path],
  ];
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, href], index) => ({
          '@type': 'ListItem', position: index + 1, name, item: clinic.url + href,
        })),
      },
      { url: clinic.url + path, ...schema },
    ],
  };
  const trail = (
    <nav className={g.crumbs} aria-label="パンくず">
      {crumbs.map(([name, href]) => href === path
        ? <span key={href} aria-current="page">{name}</span>
        : <Link key={href} href={href}>{name}</Link>)}
    </nav>
  );
  return (
    <div className="recruit-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }} />
      <div className={[s.stage, pageStyle].filter(Boolean).join(' ')}>
        {!isJob && <header className={s.nav}>
          <Link href="/" className={s.word}>
            <Image src={icon} width={45} height={45} alt="" />
            <span>Fデンタルオフィス<small>豊洲プライムスクエア院</small></span>
          </Link>
          <nav aria-label="採用情報">
            <Link href="/recruit">採用トップ</Link>
            <Link href={jobPath}>歯科衛生士の募集</Link>
            <Link href={guidePath}>求人ガイド</Link>
            <a className={s.button} href={jobPath + '#entry'}>見学・応募 <ArrowRight aria-hidden /></a>
          </nav>
        </header>}
        <main>
          {!isJob && trail}
          {children}
        </main>
        {isJob && trail}
      </div>
      <Footer closed={dh.closed} />
    </div>
  );
}

export function GuideLinks({ items = guides }: { items?: readonly Guide[] }) {
  return (
    <ul className={g.list}>
      {items.map(item => (
        <li key={item.slug}>
          <Link href={guideHref(item.slug)}>
            <Image src={item.photo.src} width={360} height={240} alt="" />
            <div>
              <span>{item.category}</span>
              <h3>{item.heading.join('')}</h3>
              <p>{item.summary}</p>
            </div>
            <ArrowRight aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Visit({ question }: { question: string }) {
  return (
    <aside className={g.visit}>
      <div className={s.label}>Visit our clinic</div>
      <h2 className={s.title}>豊洲で、働く様子を<br />見てみませんか。</h2>
      <p>{question} 見学だけのお申し込みも歓迎です。</p>
      <p>豊洲駅6a出口から徒歩2分、豊洲プライムスクエアの1階です。</p>
      <div className={s.action}>
        <Link className={s.button} href={jobPath + '#entry'}>見学・応募の窓口へ <ArrowRight aria-hidden /></Link>
        <Link className={g.link} href={jobPath}>歯科衛生士の募集要項を見る <ArrowRight aria-hidden /></Link>
      </div>
    </aside>
  );
}

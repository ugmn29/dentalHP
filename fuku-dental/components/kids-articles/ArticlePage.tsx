import { TreatmentAnswer } from '@/components/TreatmentAnswer';
import { createElement, type ReactNode, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, List, ArrowUpRight } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ReservationCta } from '@/components/ReservationCta';
import articles from './articles.json';
import { RelatedKidsArticles } from './RelatedKidsArticles';
import styles from './article.module.css';
import { clinicPath } from './article-links';
import { articleInfo, articleSchema, breadcrumbItems, siteName } from './article-metadata';

type ContentNode = string | {
  tag: string;
  attrs: Record<string, string>;
  children: ContentNode[];
};
type ArticleSection = { id: string; title: string; content: ContentNode[] };
export type Article = {
  slug: string;
  label: string;
  title: string;
  intro: ContentNode[];
  sections: ArticleSection[];
};
type Reference = { href: string; label: string };

const labels: Record<string, { english: string; category: string; summary: string }> = {
  timing: { english: 'WHEN TO CONSULT', category: '相談・治療の始め方', summary: '相談と治療の開始を分け、年齢と歯の生え方に合わせて考えます。' },
  'mft-training': { english: 'ORAL FUNCTION TRAINING', category: 'お口の使い方を育てる', summary: '舌・唇・飲み込み方の練習を、お子さまに合わせて選びます。' },
  efline: { english: 'EF LINE', category: '矯正装置を知る', summary: '舌や唇の働きに着目する、取り外し式の装置。' },
  preortho: { english: 'PREORTHO', category: '矯正装置を知る', summary: '舌を支える形と、毎日の使い方を知る。' },
  myobrace: { english: 'MYOBRACE', category: '矯正装置を知る', summary: '装置とアクティビティを組み合わせる治療。' },
  'early-treatment': { english: 'EARLY CONSULTATION', category: '歯並び・相談のタイミング', summary: '早めに確認したい5つのサインと、相談の目安。' },
};

function textContent(node: ContentNode): string {
  return typeof node === 'string' ? node : node.children.map(textContent).join('');
}

function collectReferences(nodes: ContentNode[], references: Reference[] = []): Reference[] {
  for (const node of nodes) {
    if (typeof node === 'string') continue;
    if (node.tag === 'a' && node.attrs.href?.startsWith('https://') && !clinicPath(node.attrs.href) && !references.some(r => r.href === node.attrs.href)) {
      references.push({ href: node.attrs.href, label: textContent(node) });
    }
    collectReferences(node.children, references);
  }
  return references;
}

function Content({ nodes, references }: { nodes: ContentNode[]; references: Reference[] }): ReactNode {
  return nodes.map((node, index) => {
    if (typeof node === 'string') return node;
    if (node.tag === 'a' && clinicPath(node.attrs.href)) {
      return <Link key={index} href={clinicPath(node.attrs.href)!} className={styles.contextLink}>
        <Content nodes={node.children} references={references} />
      </Link>;
    }
    if (node.tag === 'a' && node.attrs.href?.startsWith('https://')) {
      const number = references.findIndex(r => r.href === node.attrs.href) + 1;
      return <sup key={index} className={styles.citation}><a href={node.attrs.href} target="_blank" rel="noopener noreferrer" aria-label={`参考資料 ${number}：${textContent(node)}`}>[{number}]</a></sup>;
    }
    const attrs: Record<string, unknown> = { key: index };
    for (const [key, value] of Object.entries(node.attrs)) {
      if (key === 'class') attrs.className = value;
      else if (key === 'style') {
        attrs.style = Object.fromEntries(value.split(';').filter(Boolean).map(pair => pair.split(':'))) as CSSProperties;
      } else attrs[key] = value;
    }
    if (node.tag === 'img') {
      const sizes: Record<string, [number, number]> = {
        'bite-comparison.png': [1536, 1024],
        'appliance-activities.png': [1774, 887],
        'preortho-shape.jpg': [1586, 992],
        'tongue-position.jpg': [1376, 768],
        'mouth-training.jpg': [1376, 768],
      };
      const [width, height] = sizes[node.attrs.src.split('/').at(-1)!];
      attrs.width = width;
      attrs.height = height;
      return createElement('img', attrs);
    }
    if (node.tag === 'th') attrs.scope = 'col';
    const element = createElement(node.tag, attrs, <Content nodes={node.children} references={references} />);
    if (node.tag === 'table') return <div key={index} className={styles.tableWrap}>{element}</div>;
    return element;
  });
}

function Faq({ nodes, references }: { nodes: ContentNode[]; references: Reference[] }) {
  const questions: { title: string; content: ContentNode[] }[] = [];
  for (const node of nodes) {
    if (typeof node !== 'string' && node.tag === 'h3') questions.push({ title: textContent(node), content: [] });
    else questions.at(-1)?.content.push(node);
  }
  return <div className={styles.faq}>{questions.map(q => (
    <details key={q.title} open>
      <summary><span aria-hidden="true">Q.</span><h3>{q.title}</h3><span className={styles.faqToggle} aria-hidden="true" /></summary>
      <div className={styles.answer}><Content nodes={q.content} references={references} /></div>
    </details>
  ))}</div>;
}

function shortTitle(section: ArticleSection) {
  return section.id.startsWith('bite-') ? section.title.split(' ').at(-1)! : section.title;
}

function Contents({ article }: { article: Article }) {
  return <nav aria-label="この記事の目次">
    <ol>{article.sections.map((section, index) => <li key={section.id}>
      <a href={`#${section.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{shortTitle(section)}</a>
    </li>)}</ol>
  </nav>;
}

export function ArticlePage({ article }: { article: Article }) {
  const meta = labels[article.slug];
  const breadcrumbs = breadcrumbItems(article.slug);
  const references = collectReferences([...article.intro, ...article.sections.flatMap(s => s.content)]);
  const titleParts = article.title.split(' ');
  return <div className={styles.page}>
    <a href="#article-body" className={styles.skip}>本文へ移動</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article.slug, article.title)).replace(/</g, '\\u003c') }} />
    <Header />
    <main>
      <div className={styles.hero}>
        <nav className={styles.breadcrumb} aria-label="パンくずリスト">
          {breadcrumbs.map((item, index) => <span key={item.path} className={styles.crumb}>
            {index > 0 && <ChevronRight size={12} aria-hidden="true" />}
            {index === breadcrumbs.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.path}>{item.label}</Link>}
          </span>)}
        </nav>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{meta.english}<span>{meta.category}</span></p>
          <h1>{titleParts[0]}{titleParts[1] && <span>{titleParts.slice(1).join(' ')}</span>}</h1>
          <div className={styles.goldRule} />
          <p className={styles.heroSummary}>{meta.summary}</p>
          <p className={styles.clinic}>編集・発信：{siteName}　｜　更新日：<time dateTime="2026-12-15">2026年12月15日</time></p>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <article className={styles.article} id="article-body" aria-label={article.title}>
          <div className={styles.intro}><Content nodes={article.intro} references={references} /></div>
          <TreatmentAnswer path={articleInfo[article.slug].path} article />
          <details className={styles.mobileContents}>
            <summary><List size={17} aria-hidden="true" />この記事の目次<span aria-hidden="true">＋</span></summary>
            <Contents article={article} />
          </details>

          {article.sections.map((section, index) => {
            const isBite = section.id.startsWith('bite-');
            const biteTitle = shortTitle(section);
            return <section key={section.id} id={section.id} className={styles.section}>
              <h2>{isBite ? <><small>{section.title.slice(0, -(biteTitle.length + 1))}</small>{biteTitle}</> : section.title}</h2>
              {section.title === 'よくあるご質問' ? <Faq nodes={section.content} references={references} /> : (
                article.slug === 'early-treatment' && index === 0 ?
                  <div className={styles.signs}><Content nodes={section.content} references={references} /></div> :
                  <Content nodes={section.content} references={references} />
              )}
            </section>;
          })}

          {article.slug === 'timing' && <RelatedKidsArticles id="in-timing" />}
          {article.slug === 'mft-training' && <RelatedKidsArticles id="in-mft" />}
          <section className={styles.editorial}>
            <h2>この記事について</h2>
            <p>{siteName}が、お子さまの歯並びとお口の機能について解説しています。診療内容や歯科医師の紹介は、<Link href="/doctor">ドクター紹介</Link>をご覧ください。</p>
          </section>
          <div className={styles.references}>
            <details>
              <summary>参考資料・関連情報<span aria-hidden="true">＋</span></summary>
              <ol>{references.map((ref, index) => <li key={ref.href} id={`reference-${index + 1}`}>
                <span>{index + 1}.</span><a href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label}<ArrowUpRight size={12} aria-hidden="true" /></a>
              </li>)}</ol>
            </details>
          </div>
        </article>

        <aside className={styles.sidebar}>
          <div className={styles.sidebarInner}>
            <p className={styles.tocLabel}><List size={17} aria-hidden="true" />この記事の目次</p>
            <Contents article={article} />
            <div className={styles.sidebarConsult}>
              <p>お子さまの歯並びが<br />気になったら</p>
              <a href="#consultation">まずはご相談ください<ArrowRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
        </aside>
      </div>

      <div id="consultation" className={styles.consultation}>
        <ReservationCta tone="kids" eyebrow="こども矯正のご相談"
          title={'お子さまに合う始め方を、\n一緒に考えましょう。'}
          body="歯並び、噛み合わせ、舌や唇の使い方を確認し、今取り組むことと、成長を見ながら判断することをご説明します。"
          note="矯正相談は無料です。ご予約の際に、お子さまの歯並びのご相談とお伝えください。" />
      </div>

      <section className={styles.related}>
        <p className={styles.eyebrow}>READ NEXT</p>
        <h2>あわせて読みたい</h2>
        <div>{articles.filter(a => a.slug !== article.slug).map(a => (
          <Link href={articleInfo[a.slug].path} key={a.slug} prefetch={false}>
            <span><small>{labels[a.slug].category}</small><strong>{a.label}</strong><p>{labels[a.slug].summary}</p></span>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        ))}</div>
      </section>
    </main>
    <Footer />
  </div>;
}

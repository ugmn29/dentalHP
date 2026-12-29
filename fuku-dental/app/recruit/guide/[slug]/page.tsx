import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { RecruitFrame, GuideLinks, Visit, pageMeta, publisher } from '../../components/RecruitFrame';
import { guides, guidePath, guideHref, jobPath } from '../catalog';
import { articles } from '../articles';
import s from '../../hiring.module.css';
import g from '../editorial.module.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const item = await getGuide(props);
  return pageMeta(guideHref(item.slug), item.heading.join(''), item.summary, item.photo, true);
}

export default async function GuideArticle(props: Props) {
  const item = await getGuide(props);
  const { heading, slug, category, summary, photo, related } = item;
  const title = heading.join('');
  const path = guideHref(slug);
  const { intro, parts, references, visit } = articles[slug];
  const schema = {
    '@type': 'Article', headline: title, description: summary, inLanguage: 'ja',
    mainEntityOfPage: clinic.url + path, image: encodeURI(clinic.url + photo.src),
    author: publisher, publisher, articleSection: category,
  };
  return (
    <RecruitFrame path={path} title={title} schema={schema}>
      <article>
        <header className={g.mast}>
          <div>
            <div className={s.kicker}>歯科衛生士の求人ガイド　／　{category}</div>
            <h1>{heading.map(line => <span key={line}>{line}</span>)}</h1>
            <p>{summary}</p>
          </div>
          <Image src={photo.src} alt={photo.alt} width={600} height={420} preload />
        </header>
        <div className={g.story}>
          <p className={g.lead}>{intro}</p>
          <nav className={g.contents} aria-label="この記事の目次">
            <h2>この記事の内容</h2>
            <ol>
              {parts.map(({ title }, i) => (
                <li key={title}><a href={'#part-' + (i + 1)}>{title}</a></li>
              ))}
            </ol>
          </nav>
          {parts.map(({ title, paragraphs, question, example }, i) => (
            <section key={title} id={'part-' + (i + 1)} className={g.part}>
              <h2><span aria-hidden>0{i + 1}</span>{title}</h2>
              {paragraphs.map(p => <p key={p}>{p}</p>)}
              {example}
              {question && <aside className={g.ask}><strong>見学で聞いてみる</strong>「{question}」</aside>}
            </section>
          ))}
          {references && (
            <aside className={g.sources}>
              <h2>参考情報</h2>
              {references.map(([text, href]) => <a key={href} href={href}>{text}</a>)}
            </aside>
          )}
          <footer className={g.byline}>
            <p>執筆　{clinic.name}</p>
            <p>最新の給与・勤務条件は<Link href={jobPath + '#requirements'}>歯科衛生士の募集要項</Link>でご確認ください。</p>
          </footer>
          <Visit question={visit} />
        </div>
      </article>
      <section className={g.wrap}>
        <h2 className={s.title}>あわせて読みたい記事</h2>
        <GuideLinks items={guides.filter(guide => related.some(next => next === guide.slug))} />
        <Link href={guidePath} className={g.link}>歯科衛生士の求人ガイド一覧へ <ArrowRight aria-hidden /></Link>
      </section>
    </RecruitFrame>
  );
}

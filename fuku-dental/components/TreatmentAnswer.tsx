import { TreatmentChoices } from './TreatmentChoices';
import Link from 'next/link';
import { clinic } from '@/data/clinic';
import { guideUpdated, references, treatmentGuides } from '@/data/treatment-guides';

const linkStyle = 'text-[#395b45] underline decoration-[#92ac9d] underline-offset-4';

type Props = { path: string; heading?: string; article?: boolean };

export function TreatmentAnswer({ path, heading, article }: Props) {
  const guide = treatmentGuides[path];
  if (!guide) return null;

  const { title, question, answer, sources, related } = guide;
  const citations = sources.map(key => references[key]);
  const url = clinic.url + path;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': url + '#webpage',
    url,
    name: title,
    description: answer,
    inLanguage: 'ja-JP',
    dateModified: guideUpdated,
    isPartOf: { '@id': clinic.url + '/#website' },
    publisher: { '@id': clinic.url + '/#dentist' },
    citation: citations.map(source => source.url),
    relatedLink: clinic.url + related,
  };

  return (
    <section data-guide={path} aria-label={title} className="bg-[#FDFBF7] px-5 py-7 text-[#5A4D41] md:py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="mx-auto max-w-4xl text-left">
        {heading && <h1 className="mb-6 font-serif text-2xl font-bold md:text-3xl">{heading}</h1>}
        <h2 className="border-l-[3px] border-[#C5A572] pl-4 font-serif text-lg font-bold leading-relaxed md:text-xl">{question}</h2>
        <p className="mt-3 text-[15px] leading-8 md:text-base md:leading-8">{answer}</p>
        {guide.treatmentNote && (
          <p className="mt-3 border-l-2 border-[#ded8cb] pl-4 text-sm leading-7">{guide.treatmentNote}</p>
        )}
        <TreatmentChoices path={path} />
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 text-sm leading-6">
          <Link href={related} prefetch={false} className={linkStyle}>{treatmentGuides[related].title}を見る</Link>
          <details className="max-w-full text-[#645f56] open:w-full">
            <summary className="cursor-pointer">参考文献・医院情報</summary>
            <ul className="my-2 list-disc space-y-1 pl-5">
              {citations.map(source => (
                <li key={source.url}><a className={linkStyle} href={source.url}>{source.title}</a></li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-5">
              <Link className={linkStyle} href="/doctor">院長　{clinic.director}</Link>
              {!article && <span>更新日　<time dateTime={guideUpdated}>{guideUpdated.replace('-', '年').replace('-', '月')}日</time></span>}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

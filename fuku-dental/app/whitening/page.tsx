import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, ClipboardList,
  Compass, MapPin, MessageCircleQuestion, Phone, Wallet,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { clinic, tel } from '@/data/clinic';
import { whiteningFees } from '@/data/price-list';
import { references, treatmentGuides } from '@/data/treatment-guides';
import { WEB_RESERVATION_URL } from '@/lib/reservation';
import { PlanGuide, PlanPrices } from './WhiteningPlans';
import styles from './whitening.module.css';

const title = '豊洲のホワイトニング｜料金・通院回数・選び方｜' + clinic.name;
const description = '豊洲駅6a出口から徒歩2分。オフィス・ホーム・デュアルホワイトニングの料金や通院回数、施術の流れをご紹介します。歯の黄ばみや着色、しみやすさについてもご相談ください。';
const url = clinic.url + '/whitening';
const portrait = '/images/pages/whitening/smile.webp';
const bookingLabel = 'ホワイトニングの相談予約';

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, siteName: clinic.name, locale: 'ja_JP', type: 'website',
    images: [{ url: clinic.url + portrait, width: 1672, height: 941, alt: 'ホワイトニングのイメージ' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [clinic.url + portrait] },
};

const contents = [
  { id: 'whitening-methods', label: '選び方', icon: Compass },
  { id: 'whitening-cost', label: '料金・プラン', icon: Wallet },
  { id: 'flow', label: '施術の流れ', icon: ClipboardList },
  { id: 'faq', label: 'よくある質問', icon: MessageCircleQuestion },
];

function BookingLink() {
  return (
    <a href={WEB_RESERVATION_URL} className={styles.book} target="_blank" rel="noopener noreferrer">
      <CalendarDays aria-hidden="true" />
      {bookingLabel}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

function WhiteningHero() {
  return (
    <>
      <section className={styles.hero} data-analytics-section="whitening-hero">
        <Image className={styles.portrait} src={portrait} alt="" fill preload />
        <div className={styles.heroInner}>
          <h1 className={styles.kicker}>
            <span lang="en" aria-hidden="true">Whitening</span>豊洲のホワイトニング
          </h1>
          <p className={styles.headline}><em>自然な白さ</em>で、<br />もっと笑顔に。</p>
          <div className={styles.intro}>
            <p><MapPin size={18} aria-hidden="true" />豊洲駅 6a出口 徒歩2分</p>
            <p>オフィス {whiteningFees.office} <span>／</span> ホーム {whiteningFees.home} <small>（税込）</small></p>
          </div>
          <div className={styles.actions}>
            <BookingLink />
            <a href="#whitening-cost" className={styles.priceLink}>
              料金・プランを見る <ChevronDown aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <nav aria-label="ホワイトニングのページ内メニュー" className={styles.nav}>
        {contents.map(({ id, label, icon: Icon }) => (
          <a key={id} href={'#' + id}>
            <Icon strokeWidth={1.45} aria-hidden="true" />
            {label}
            <ChevronDown size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </>
  );
}

const steps = [
  ['ご希望の聞き取り', '前歯の一部か、笑ったときに見える歯全体か。鏡を見ながら、気になるところやご希望の日程を伺います。'],
  ['お口の診察と色の確認', 'むし歯や歯ぐきの状態、しみる症状、詰め物の位置を確認します。色見本（シェードガイド）で今の歯の色を見て、目指す白さを相談します。'],
  ['着色の除去とプラン選び', '必要に応じて茶渋や歯石を取り除きます。歯本来の色を確認してから、方法・回数・費用をご説明します。'],
  ['院内での施術・ご自宅でのケア', 'オフィスは院内で薬剤を塗ります。ホームは歯並びをデジタルスキャンして専用のマウスピースを作り、薬剤の量や使い方をお伝えします。'],
  ['色の変化としみやすさの確認', '施術前の色と見比べ、歯や歯ぐきに違和感がないかを確認します。ご自宅での歯磨きや着色を防ぐ工夫は、資料を使ってご説明します。'],
];

function TreatmentFlow() {
  return (
    <section className={styles.section} id="flow">
      <div className={styles.split}>
        <div>
          <p className={styles.eyebrow} lang="en">Treatment flow</p>
          <h2 className={styles.heading}>初診から施術後まで</h2>
          <p className={styles.lead}>初回はお口の状態を確認します。先に治療が必要な場合は、ホワイトニングを始める時期をあらためてご相談します。</p>
          <div className={styles.photos}>
            <Image src="/images/pages/homepage/豊洲-歯科-原因から考える-根本治療.webp" alt="院内のモニターを使って説明する福永院長" width={700} height={480} />
            <Image src="/images/pages/facilities/豊洲-歯科-3Dスキャナー-スキャンイメージ.webp" alt="歯並びを読み取る口腔内スキャナー" width={350} height={235} />
          </div>
        </div>
        <ol className={styles.steps}>
          {steps.map(([heading, body], index) => (
            <li key={heading}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{heading}</h3><p>{body}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const guide = treatmentGuides['/whitening'];
const sources = [
  ...guide.sources.map(key => references[key]),
  { title: '九州歯科大学附属病院｜無髄歯漂白', url: 'https://www.kyu-dent.ac.jp/hospital/specialty/save_treatment/' },
];
const questions = [
  guide,
  {
    question: 'どのくらい白くなりますか？',
    answer: '歯のもとの色や変色の原因によって、色の変わり方には個人差があります。何段階白くなるかを事前にお約束することはできません。色見本を一緒に見ながら目標を決めます。',
  },
  treatmentGuides['/whitening/safety'],
  {
    question: '詰め物や被せ物も白くなりますか？',
    answer: '詰め物や被せ物は、ホワイトニングでは基本的に色が変わりません。周りの歯との色の差が気になりそうなときは、施術前に仕上がりや交換の必要性も相談します。',
  },
  {
    question: '施術を見合わせることはありますか？',
    answer: 'むし歯や歯周病、強い知覚過敏がある場合は、先に治療が必要なことがあります。妊娠中・授乳中の方や持病のある方は、施術を希望される際にお知らせください。',
  },
  treatmentGuides['/whitening/duration'],
];

function Questions() {
  return (
    <section className={styles.faq} id="faq" data-guide="/whitening">
      <div className={styles.section}>
        <div className={styles.center}>
          <p className={styles.eyebrow} lang="en">FAQ</p>
          <h2 className={styles.heading}>よくあるご質問</h2>
        </div>
        <div className={styles.faqList}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary><span aria-hidden="true">Q</span>{question}<span className={styles.toggle} aria-hidden="true" /></summary>
              <p className={styles.answer}>{answer}</p>
            </details>
          ))}
        </div>
        <div className={styles.links}>
          <Link href="/whitening/safety" className={styles.textLink}>しみる症状と注意点<ArrowRight aria-hidden="true" /></Link>
          <Link href="/whitening/duration" className={styles.textLink}>白さの変化と持続期間<ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function Consultation() {
  return (
    <>
      <section className={styles.consult} data-analytics-section="whitening-consultation">
        <div className={styles.section}>
          <p className={styles.eyebrow} lang="en">Reservation</p>
          <h2 className={styles.heading}>歯の色のお悩みを、<wbr />ご相談ください。</h2>
          <p>どの方法にするかは、受診後に決められます。<br />お急ぎの方は、お電話でご相談ください。</p>
          <div className={styles.actions}>
            <BookingLink />
            <a className={styles.priceLink} href={tel}><Phone aria-hidden="true" />{clinic.phone}</a>
          </div>
        </div>
      </section>
      <aside className={styles.credits} aria-label="監修者と参考文献">
        <Link href="/doctor">
          <Image width={74} height={74} src="/images/pages/homepage/豊洲-歯科-院長-福永真大.webp" alt="" />
          <span>この記事の監修者<strong>院長・歯科医師　{clinic.director}</strong></span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <div>
          <p>参考文献</p>
          {sources.map(source => <a key={source.url} href={source.url}>{source.title}<ArrowUpRight size={14} aria-hidden="true" /></a>)}
        </div>
      </aside>
    </>
  );
}

export default function WhiteningPage() {
  const schema = {
    '@context': 'https://schema.org', '@type': 'MedicalWebPage', '@id': url + '#webpage',
    url, name: guide.title, description: guide.answer, inLanguage: 'ja-JP',
    isPartOf: { '@id': clinic.url + '/#website' }, publisher: { '@id': clinic.url + '/#dentist' },
    citation: sources.map(source => source.url), relatedLink: clinic.url + guide.related,
  };
  return (
    <>
      <Header />
      <main className={styles.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        <WhiteningHero />
        <PlanGuide />
        <PlanPrices />
        <TreatmentFlow />
        <Questions />
        <Consultation />
      </main>
      <Footer bookingLabel={bookingLabel} />
    </>
  );
}

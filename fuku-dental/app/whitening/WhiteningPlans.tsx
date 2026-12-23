import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight, CalendarHeart, Coffee, House, Hospital, Layers2, ScanSearch, Sparkles,
} from 'lucide-react';
import { whiteningFees } from '@/data/price-list';
import styles from './whitening.module.css';

const needs = [
  {
    icon: CalendarHeart,
    title: '結婚式や前撮りを控えている',
    answer: 'まずは撮影日や挙式日をお知らせください。院内で施術するオフィスを中心に、ご自宅でも続けられる場合はデュアルも含めて、日程を一緒に考えます。',
    href: '#office', link: '院内での施術と料金を見る',
  },
  {
    icon: House,
    title: '自宅で自分のペースで続けたい',
    answer: 'ホームホワイトニングは、専用のマウスピースに薬剤を入れてご自宅で使う方法です。毎日どのくらい装着できるか、生活に合わせて相談しましょう。',
    href: '#home', link: 'ホームの料金と期間を見る',
  },
  {
    icon: Layers2,
    title: '通院と自宅のケアを併用したい',
    answer: 'デュアルホワイトニングでは、院内での施術に加え、ご自宅でも薬剤を使います。通院できる日とご自宅での使用時間の両方を確認します。',
    href: '#dual', link: 'デュアルの料金と通院回数を見る',
  },
  {
    icon: Coffee,
    title: 'コーヒーやお茶の着色が気になる',
    answer: '歯の表面の着色は、クリーニングで落とせることがあります。汚れを落とした後の色を確認してから、歯自体の色も明るくしたいかを考えましょう。',
    href: '/preventive/cleaning', link: 'クリーニングについて見る',
  },
  {
    icon: ScanSearch,
    title: '前歯が1本だけ暗く見える',
    answer: 'まずは変色の原因を調べます。神経を取った歯の場合は、歯の内側から色を明るくするウォーキングブリーチが選択肢になることがあります。',
    href: '#internal', link: 'ウォーキングブリーチについて見る',
  },
];

export function PlanGuide() {
  return (
    <section id="whitening-methods" className={styles.section}>
      <div className={styles.split}>
        <div>
          <p className={styles.eyebrow} lang="en">Plan guide</p>
          <h2 className={styles.heading}>ご希望に合う<br />ホワイトニングは？</h2>
          <Image
            className={styles.guidePhoto} src="/images/pages/whitening/shade-guide.webp"
            width={1128} height={752} alt="歯の色見本と透明なマウスピースのイメージ"
          />
        </div>
        <div className={styles.guideList}>
          {needs.map(({ icon: Icon, title, answer, href, link }, index) => (
            <details key={title} open={index === 0}>
              <summary>
                <Icon aria-hidden="true" strokeWidth={1.5} />
                {title}
                <span aria-hidden="true" className={styles.toggle} />
              </summary>
              <div className={styles.answer}>
                <p>{answer}</p>
                <a className={styles.textLink} href={href}>{link}<ArrowRight aria-hidden="true" /></a>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const plans = [
  {
    id: 'office', icon: Hospital, label: 'オフィス', location: '歯科医院で',
    price: whiteningFees.office, visits: '1〜3回', time: '施術1回 約60〜90分',
    body: '歯科医院で薬剤を塗布します。ご自宅でマウスピースを使う時間を取りにくい方に向いています。',
  },
  {
    id: 'home', icon: House, label: 'ホーム', location: 'ご自宅で',
    price: whiteningFees.home, visits: '1〜2回', time: 'ご自宅で約2〜4週間',
    body: '歯並びに合わせたマウスピースと薬剤を使います。ご自宅で毎日決まった時間を取れる方に向いています。',
  },
  {
    id: 'dual', icon: Sparkles, label: 'デュアル', location: '歯科医院とご自宅で',
    price: whiteningFees.dual, visits: '2〜4回', time: '院内施術とホームの併用',
    body: 'オフィスとホームを併用します。院内で施術を受けた後も、ご自宅で歯の色の変化を見ながら続けられます。',
  },
];

export function PlanPrices() {
  return (
    <section id="whitening-cost" className={styles.pricing}>
      <div className={styles.section}>
        <div className={styles.center}>
          <p className={styles.eyebrow} lang="en">Plans &amp; fees</p>
          <h2 className={styles.heading}>3つの方法と料金</h2>
          <p>すべて自由診療です。料金は税込で表示しています。</p>
        </div>
        <div className={styles.plans}>
          {plans.map(({ id, icon: Icon, label, location, price, visits, time, body }) => (
            <article id={id} key={id} className={styles.plan}>
              <Icon size={32} strokeWidth={1.35} aria-hidden="true" />
              <p>{location}</p>
              <h3>{label}<span className="sr-only">ホワイトニング</span></h3>
              <p className={styles.amount}>{id === 'office' && <small>1回</small>}{price}</p>
              <p className={styles.description}>{body}</p>
              <dl>
                <div><dt>通院の目安</dt><dd>{visits}</dd></div>
                <div><dt>{id === 'dual' ? '進め方' : '時間・期間'}</dt><dd>{time}</dd></div>
                {id === 'office' && <div><dt>3回コース</dt><dd>{whiteningFees.officeThree}</dd></div>}
              </dl>
            </article>
          ))}
        </div>
        <aside id="internal" className={styles.internal}>
          <div>
            <h3>ウォーキングブリーチ</h3>
            <p>神経を取った歯の内側に薬剤を入れ、色の変化を確認しながら複数回にわたって交換します。歯の根の一部が吸収されるリスクがあります。</p>
          </div>
          <p className={styles.amount}>{whiteningFees.internal}</p>
        </aside>
        <div className={styles.notes} id="whitening-safety">
          <p>歯の状態によって、白くなる程度や必要な回数、期間は異なります。施術中や施術後に一時的に歯がしみたり、歯ぐきに刺激を感じたりすることがあります。</p>
          <p>むし歯の治療や被せ物の交換が必要な場合は別途費用がかかります。施術前に、料金に含まれる内容と費用の総額をご説明します。</p>
        </div>
        <div className={styles.links}>
          <Link href="/whitening/types" className={styles.textLink}>3つの方法を詳しく比較する<ArrowRight aria-hidden="true" /></Link>
          <Link href="/whitening/cost" className={styles.textLink}>料金表を見る<ArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

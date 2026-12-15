import { TreatmentAnswer } from '@/components/TreatmentAnswer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronRight, MoveUpRight } from 'lucide-react';
import { SupportSections } from './SupportSections';
import { TeensHero } from './TeensHero';
import DoctorIntroduction from '../DoctorIntroduction';
import styles from './teens.module.css';


const navigation = [
  ['01', '歯を残す方針', '#our-policy'],
  ['02', '今、相談する理由', '#growth'],
  ['03', 'お口の筋肉のバランス', '#oral-balance'],
  ['04', '治療の考え方', '#treatment-methods'],
] as const;

const habits = [
  { number: '01', name: '舌の力は、内側から外へ', english: 'FROM THE INSIDE', description: '舌は歯列の内側から歯に力を及ぼします。普段の舌の位置や、歯を押す癖がないかを確認します。' },
  { number: '02', name: '唇・頬の力は、外側から内へ', english: 'FROM THE OUTSIDE', description: '唇と頬は歯列の外側から歯に力を及ぼします。自然に口を閉じられるか、力が入りすぎていないかを確認します。' },
  { number: '03', name: '普段の位置と、力のバランス', english: 'EVERYDAY BALANCE', description: '歯の位置には、休んでいるときに持続してかかる力も関係します。舌・唇・頬の位置や働き、飲み込み方などを合わせて確認します。' },
];

function OralBalanceDiagram() {
  return (
    <figure className={styles.balanceFigure}>
      <p className={styles.diagramTopLabel}>歯は、内側と外側の力を受けています</p>
      <div className={styles.anatomyVisual}>
        <Image
          className={styles.anatomyImage}
          src="/images/pages/orthodontics/teens/oral-muscle-balance-v2.webp"
          width={1254}
          height={1254}
          sizes="(max-width: 640px) calc(100vw - 76px), (max-width: 1100px) 42vw, 460px"
          alt="下の歯列を斜め上から見た図。金茶色の矢印は舌から歯へ向かう外向きの力、緑の矢印は唇と左右の頬から歯へ向かう内向きの力を示しています。"
        />
        <svg className={styles.forceArrows} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <g className={styles.tongueForce}>
            <path d="M39 41L27 42M61 41L73 42M50 49V60" />
            <path d="M31 38.5L27 42L31.5 45M68.5 38.5L73 42L68.5 45M46.5 56L50 60L53.5 56" />
          </g>
          <g className={styles.outerForce}>
            <path d="M8 42H18M92 42H82M50 81V70" />
            <path d="M14 38.5L18 42L14 45.5M86 38.5L82 42L86 45.5M46.5 74L50 70L53.5 74" />
          </g>
        </svg>
        <span className={`${styles.anatomyLabel} ${styles.tongueLabel}`} aria-hidden="true">舌（ベロ）</span>
        <span className={`${styles.anatomyLabel} ${styles.cheekLabel}`} aria-hidden="true">頬</span>
        <span className={`${styles.anatomyLabel} ${styles.otherCheekLabel}`} aria-hidden="true">頬</span>
        <span className={`${styles.anatomyLabel} ${styles.lipLabel}`} aria-hidden="true">唇</span>
      </div>
      <div className={styles.forceLegend} aria-hidden="true">
        <p className={styles.tongueLegend}><ArrowRight size={20} strokeWidth={2.2} /><span><strong>舌</strong>内側から外へ</span></p>
        <p className={styles.outerLegend}><ArrowRight size={20} strokeWidth={2.2} /><span><strong>唇・頬</strong>外側から内へ</span></p>
      </div>
      <figcaption>矢印は力の向きを示す模式表現です。<br />力の強さや歯の移動量を示すものではありません。</figcaption>
    </figure>
  );
}

export default function TeensOrthodonticsContent({ preview = false }: { preview?: boolean }) {
  return (
    <article className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="パンくずリスト">
        <Link href={preview ? "/design-review" : "/"} target={preview ? "_top" : undefined}>ホーム</Link><ChevronRight size={12} aria-hidden="true" />
        <Link href={preview ? "/design-review/orthodontics" : "/orthodontics"} target={preview ? "_top" : undefined}>矯正歯科</Link><ChevronRight size={12} aria-hidden="true" />
        <span aria-current="page">中学生・高校生の矯正</span>
      </nav>

      <TeensHero />
      <TreatmentAnswer path="/orthodontics/teens" />

      <nav className={styles.sectionNav} aria-label="このページの内容">
        {navigation.map(([number, label, href]) => <a key={href} href={href}><span>{number}</span>{label}<ArrowDown size={12} aria-hidden="true" /></a>)}
      </nav>

      <section id="our-policy" className={styles.policy} aria-labelledby="policy-heading">
        <div className={styles.policyLabel}><span className={styles.sectionNumber}>01</span><p className={styles.eyebrow}>OUR PROMISE</p><p>大切にしている<br />治療の方針</p></div>
        <div className={styles.policyCopy}>
          <h2 id="policy-heading">中高生の健康な永久歯は、<br /><em>抜かずに治療します。</em></h2>
          <p>当院では、中高生に対して、歯を並べるスペースをつくる目的で<br className={styles.desktopBreak} />健康な永久歯を抜く矯正治療は行いません。</p>
          <p>歯の位置、歯列の幅、顎の関係、噛み合わせ。<br className={styles.desktopBreak} />今ある状態を丁寧に調べ、歯を残すための方法を検討します。</p>
          <div className={styles.policyNotes}>
            <p>非抜歯で対応できる範囲は、精密検査の結果に基づいてご説明します。</p>
            <p>※むし歯などで保存が難しい歯や親知らずなど、歯を並べること以外を目的とする抜歯は別に判断します。</p>
          </div>
        </div>
      </section>

      <DoctorIntroduction
        sectionId="teen-doctor"
        consultationMessage="お子さまの成長やお口の使い方も確認し、必要な装置やトレーニングについてご説明します。ご本人と保護者の方のお話を伺いながら、毎日の習慣づくりも一緒に考えていきます。"
      />

      <section id="growth" className={styles.growth} aria-labelledby="growth-heading">
        <div className={styles.growthIntro}>
          <div><p className={styles.eyebrow}>02 — THE RIGHT TIMING</p><h2 id="growth-heading">「大人になってから」<br />と決める、その前に。</h2></div>
          <div className={styles.growthText}><p>成長を治療に生かせる時間には、限りがあります。<br />中高生の今、どのような選択肢があるかを確認しておくことが大切です。</p><p>学年だけで一律に判断せず、顎の成長や永久歯の生え方、噛み合わせから、お子さまに合う時期を考えます。</p></div>
        </div>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}><span className={styles.timelineDot} /><p className={styles.timelineStage}>小学生ごろ</p><h3>歯の生え変わりを見守る</h3><p>永久歯が生える環境や、<br />顎の発育を確認する時期。</p></div>
          <div className={`${styles.timelineItem} ${styles.timelineCurrent}`}><span className={styles.timelineDot} /><div className={styles.timelineFlag}>このページの対象</div><p className={styles.timelineStage}>中学生・高校生</p><h3>今、使える成長を確認する</h3><p>永久歯の歯並びとお口の機能を、<br />一緒に考えるタイミング。</p></div>
          <div className={styles.timelineItem}><span className={styles.timelineDot} /><p className={styles.timelineStage}>成長が落ち着いてから</p><h3>その時の状態に合う治療へ</h3><p>成人になってからも、<br />状態に応じた矯正治療は可能です。</p></div>
        </div>
        <p className={styles.timelineNote}>成長の時期・程度には個人差があります。中高生でも成長が落ち着いている場合があり、高校卒業を一律の治療期限とするものではありません。</p>
        <a href="#teen-consultation" className={styles.textLink}>治療を始める前に、まず今の状態を知る <ArrowRight size={17} aria-hidden="true" /></a>
      </section>

      <section id="oral-balance" className={styles.balance} aria-labelledby="balance-heading">
        <div className={styles.balanceHeader}><p className={styles.eyebrow}>03 — FUNCTION & BALANCE</p><h2 id="balance-heading">歯並びを考えるとき、<br /><span>お口の筋肉</span>にも目を向けます。</h2><p>舌・唇・頬は、いつも歯のすぐそばに。<br />普段の位置や使い方も、歯の位置に関係しています。</p></div>
        <div className={styles.balancePrinciple}>
          <h3>当院の矯正治療は、<br />習慣づくりが基本です。</h3>
          <div>
            <p>舌・唇・頬のバランスを整え、自然な位置や使い方を毎日の習慣にすることを、特に大切にしています。</p>
            <p>装置による治療と合わせて、歯並びや口元の見た目の調和を目指します。治療後も、日々の習慣づくりと保定を続け、後戻りしにくい環境を整えていきます。</p>
          </div>
        </div>
        <div className={styles.balanceGrid}>
          <OralBalanceDiagram />
          <div className={styles.habits}>{habits.map(habit => <div key={habit.number} className={styles.habit}><span className={styles.habitNumber}>{habit.number}</span><div><p className={styles.habitEnglish}>{habit.english}</p><h3>{habit.name}</h3><p>{habit.description}</p></div></div>)}</div>
        </div>
        <div className={styles.trainingNote}>
          <div>
            <p className={styles.eyebrow}>歯の位置 × お口の使い方</p>
            <h3>装置による矯正と、<br />必要なお口のトレーニングを。</h3>
            <figure className={styles.trainingIllustration}>
              <Image
                src="/images/pages/orthodontics/teens/appliances-and-habits-v1.webp"
                alt="左は矯正装置をつけた口元、右は手鏡で唇の状態を確認する中高生のイラスト。装置による矯正と、毎日のお口の習慣づくりを表しています。"
                width={1536}
                height={1024}
                sizes="(max-width: 767px) calc(100vw - 76px), (max-width: 1100px) 42vw, 500px"
              />
              <figcaption><span>装置で歯の位置を整える</span><span>毎日のお口の使い方を整える</span></figcaption>
            </figure>
          </div>
          <div>
            <p>検査で機能や癖を確認し、必要に応じてMFT（口腔筋機能療法）を組み合わせます。一人ひとりに合うトレーニングを一緒に確認し、毎日の生活の中で続けられるようサポートします。</p>
            <p>トレーニングは矯正装置や治療後の保定に代わるものではありません。それぞれの役割を組み合わせ、歯並びとお口の働きの両方を整えていきます。</p>
            <Link href="/kidsortho/mft-training" target="_top" className={styles.textLink}>お口のトレーニングについて <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="treatment-methods" className={styles.methods} aria-labelledby="methods-heading">
        <div className={styles.methodsHeader}><div><p className={styles.eyebrow}>04 — TREATMENT APPROACH</p><h2 id="methods-heading">今ある歯を生かすために、<br />歯列全体から考える。</h2></div><p>どの装置を使うかの前に、<br />どこに、どう歯を動かすか。<br />噛み合わせまで含めて計画します。</p></div>
        <div className={styles.methodRows}>
          <div><span>01</span><h3>成長と歯の生え方を確認する</h3><p>残っている成長や永久歯の状態から、治療の時期と方法を検討します。</p></div>
          <div><span>02</span><h3>歯が並ぶスペースを考える</h3><p>奥歯の位置や歯列の幅などを確認し、歯を支える骨の範囲を考慮して計画します。</p></div>
          <div><span>03</span><h3>必要な装置を組み合わせる</h3><p>ワイヤー、マウスピース、付加装置などから、診断に応じて適切な方法を選びます。</p></div>
        </div>
        <Link href={preview ? "/design-review/non-extraction" : "/orthodontics/non-extraction"} target={preview ? "_top" : undefined} className={styles.relatedFeature}><div><p>もっと詳しく知りたい方へ</p><h3>歯を抜かずに並べる、<br className={styles.mobileBreak} />矯正治療の方法。</h3><span>歯を抜かない矯正治療のページを見る</span></div><MoveUpRight size={28} strokeWidth={1.25} aria-hidden="true" /></Link>
      </section>

      <SupportSections preview={preview} />
      <aside className={styles.references} aria-label="参考資料"><p>成長・お口の機能に関する参考資料</p><a href="https://www.jspd.or.jp/question/qa/" target="_blank" rel="noopener noreferrer">日本小児歯科学会：歯並び・かみ合わせのQ＆A</a><a href="https://www.aapd.org/media/Policies_Guidelines/BP_DevelopDentition.pdf" target="_blank" rel="noopener noreferrer">米国小児歯科学会：発育期の歯列と咬合の管理（英語・PDF）</a><a href="https://www.ortho.dent.kyushu-u.ac.jp/about/faq.html" target="_blank" rel="noopener noreferrer">九州大学病院 矯正歯科：Q＆A</a></aside>
    </article>
  );
}

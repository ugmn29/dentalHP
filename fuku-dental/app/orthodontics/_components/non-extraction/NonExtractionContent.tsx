import { TreatmentAnswer } from '@/components/TreatmentAnswer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Plus } from 'lucide-react';
import { priceCategories } from '@/data/price-list';
import { ORTHODONTIC_FEES } from '@/data/orthodontics-fees';
import { WEB_RESERVATION_URL } from '@/lib/reservation';
import DoctorIntroduction from '../DoctorIntroduction';
import styles from './non-extraction.module.css';
import heroStyles from './hero-candidate.module.css';


const navigation = [
  ['01', '歯を残す方針', '#non-extraction-policy'],
  ['02', '院長の考え方', '#non-extraction-doctor'],
  ['03', '4つの方法', '#non-extraction-methods'],
  ['04', '装置の選び方', '#non-extraction-devices'],
  ['05', '相談の流れ', '#non-extraction-flow'],
  ['06', '費用・期間', '#non-extraction-fees'],
] as const;

const concerns = [
  {
    label: 'FOR CHILDREN & YOUNG ADULTS',
    title: 'お子さま・若年者の方',
    items: ['まだ成長途中なのに、永久歯を抜くと言われた', '小臼歯を抜く必要があると言われた', '健康な歯をできるだけ残したい', '顎の成長を利用した方法がないか知りたい', '将来の顔立ちや噛み合わせまで考えてほしい'],
  },
  {
    label: 'FOR ADULTS',
    title: '大人の方',
    items: ['矯正相談で2本または4本の抜歯を提案された', '非抜歯では口元が出ると言われた', '抜歯によって口元が下がりすぎないか不安', 'マウスピース矯正では難しいと言われた', 'ワイヤーとマウスピースの両方を比較したい'],
  },
];

const methods = [
  {
    number: '01',
    title: '成長と歯の生え変わりを\n利用する',
    image: 'front-teeth-position.png',
    alt: '前歯の位置と歯列全体の形を考えるための模式図',
    caption: '前歯だけでなく、歯列全体の位置と形を考える模式図',
    body: '成長期のお子さまでは、顎の成長や永久歯の生え変わりを確認しながら、歯が並ぶための環境を整えます。大切なのは、早く装置を付けることではなく、早く状態を知ることです。',
    points: ['顎の成長', '永久歯の生え変わり', '前歯の位置', '口元のバランス'],
  },
  {
    number: '02',
    title: '奥歯を移動させて\nスペースをつくる',
    image: 'molar-distalization.png',
    alt: '奥歯を後方へ動かし、前方の歯が並ぶスペースを考える模式図',
    caption: '奥歯の位置を調整してスペースを確保する考え方',
    body: '奥歯の位置を段階的に調整し、前方の歯が並ぶためのスペースを確保できる場合があります。前歯だけに負担をかけず、歯列全体でスペースを考えます。',
    points: ['奥歯の位置', '歯列全体の形', '前歯の負担軽減', 'アンカースクリュー併用'],
  },
  {
    number: '03',
    title: '歯列の幅と\n上下の前後関係を整える',
    image: 'arch-width-bite.png',
    alt: '上下の歯列の幅と噛み合わせを整える考え方を示した模式図',
    caption: '歯列の幅と、上下の噛み合わせを考える模式図',
    body: '歯を支える骨や歯ぐきの状態を確認しながら、歯列の幅、歯列全体の形、上下の前後関係、噛み合わせの深さを整えます。',
    points: ['歯列幅', '上下の前後関係', '噛み合わせの深さ', '顎の位置'],
  },
  {
    number: '04',
    title: '欠損部のスペースと\n噛み合わせを利用する',
    image: 'missing-space-movement.png',
    alt: 'すでに歯を失っている部分のスペースへ周囲の歯を移動させる模式図',
    caption: 'すでにある欠損部のスペースを利用する考え方',
    body: 'すでに歯を失っている部分がある場合、そのスペースへ周囲の歯を移動させ、矯正治療に利用できることがあります。治療後にどこで噛むのかまで考えて計画します。',
    points: ['欠損部のスペース', '奥歯の接触', '歯の高さ', '噛み合わせの安定'],
  },
];

const devices = [
  {
    number: '01', label: 'WIRE & BRACKETS', title: '特殊なワイヤーと\nブラケット',
    lead: '口元に調和する位置へ、細かく調整。',
    body: '前歯の位置と傾き、歯の高さ、根の向き、奥歯の前後的位置、噛み合わせの深さを細かく調整します。前歯を無理に前方へ押し出してスペースをつくる方法に偏りません。',
    points: ['前歯の位置と傾き', '歯の高さ', '奥歯の前後的位置', '上下の歯の接触関係'],
  },
  {
    number: '02', label: 'ALIGNER & SUPPORTING DEVICES', title: 'マウスピース＋\n付加装置・アンカースクリュー',
    lead: '必要な装置を組み合わせ、歯列全体を考える。',
    body: '透明なマウスピースに、アタッチメント、顎間ゴム、付加装置、歯科矯正用アンカースクリューなどを組み合わせ、歯列全体の移動を計画します。',
    points: ['歯列幅と形の調整', '奥歯の位置調整', '前歯の位置コントロール', '欠損部への移動'],
  },
];

const steps = [
  { title: '矯正相談', body: '現在のお悩みや、他院で受けた説明を確認します。他院のレントゲン、口腔内写真、治療計画書などをお持ちの場合はご持参ください。' },
  { title: '精密検査・診断', body: '顔貌、口元、レントゲン、口腔内スキャン、歯列の幅、噛み合わせ、顎の位置、歯を支える骨と歯ぐきなどを確認します。' },
  { title: '治療方法のご説明', body: 'ワイヤー矯正、マウスピース矯正、付加装置、アンカースクリューをどのように組み合わせるかをご説明します。その場で治療を始める必要はありません。' },
];

const questions = [
  { q: '20代前半では、本当に健康な歯を抜きませんか？', a: '当院では、20代前半までの方に対し、歯を並べるスペースをつくる目的で健康な永久歯を抜く矯正治療は行いません。診断の結果、非抜歯で無理なく治療することが難しい場合は、20代後半以降に改めて治療を検討することをご提案します。' },
  { q: '大人でも非抜歯で治療できますか？', a: '大人でも、歯列の幅、奥歯の位置、上下の前後関係、欠損部のスペースなどを利用し、非抜歯で治療できる場合があります。歯を支える骨や歯ぐきの状態も含めて診断します。' },
  { q: '非抜歯では口元が出ませんか？', a: '非抜歯だから必ず口元が出るわけではありません。口元の変化は、前歯をどの位置に仕上げるか、どこからスペースを確保するかによって変わります。' },
  { q: 'マウスピースでも難しい歯並びを治療できますか？', a: 'マウスピース単独では難しい場合でも、付加装置、顎間ゴム、アンカースクリューなどを併用することで対応できる場合があります。症例によってはワイヤー矯正をご提案します。' },
  { q: '他院で抜歯を提案されています。相談だけでもよいですか？', a: '相談だけでも構いません。他院の診断を否定することが目的ではなく、健康な歯を残せる別の治療方法があるかを確認します。' },
];

const adultPrices = priceCategories.find(category => category.id === 'adult-ortho')?.items ?? [];
const feeRows = [
  { label: '小児矯正／永久歯列のワイヤー矯正', price: ORTHODONTIC_FEES.permanentWire, note: '3〜18歳の料金区分。治療範囲により異なります。' },
  { label: '成人矯正／ワイヤー矯正', price: adultPrices.find(item => item.name === 'ワイヤー矯正')?.price, note: '19歳以上。月々の調整料は別途かかります。' },
  { label: '成人矯正／マウスピース矯正', price: ORTHODONTIC_FEES.adultAligner, note: '19歳以上。症状や付加装置の有無により異なります。' },
];

const additionalFeeRows = [
  { label: '成人矯正の検査', name: '検査' },
  { label: '成人矯正の診断・治療計画説明', name: '診断・治療計画説明' },
  { label: '成人ワイヤー矯正の調整料', name: '毎月調整料' },
  { label: 'アンカースクリュー（必要な場合）', name: 'アンカースクリュー（必要な場合）' },
  { label: 'ホワイトワイヤー（希望される場合）', name: 'ホワイトワイヤー使用の場合' },
].map(row => ({ ...row, price: adultPrices.find(item => item.name === row.name)?.price }));

export default function NonExtractionContent({ preview = false }: { preview?: boolean }) {
  return (
    <article className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="パンくずリスト">
        <Link href={preview ? "/design-review" : "/"} target={preview ? "_top" : undefined}>ホーム</Link><ChevronRight size={12} aria-hidden="true" />
        <Link href={preview ? "/design-review/orthodontics" : "/orthodontics"} target={preview ? "_top" : undefined}>矯正歯科</Link><ChevronRight size={12} aria-hidden="true" />
        <span aria-current="page">歯を抜かない矯正治療</span>
      </nav>

      <section className={`${styles.hero} ${heroStyles.typography} ${heroStyles.integrated}`} aria-labelledby="non-extraction-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}><span aria-hidden="true" />歯を抜かない矯正治療</p>
            <h1 id="non-extraction-title" className={styles.heroTitle}><span>その歯、</span><strong>抜く前に。</strong></h1>
            <p className={styles.heroLead}>子どもも大人も、<br />歯を残せる可能性を、もう一度。</p>
            <div className={styles.heroActions}>
              <a href={WEB_RESERVATION_URL} className={styles.primaryLink} target="_blank" rel="noopener noreferrer" data-analytics-location={preview ? "non_extraction_preview_hero" : "non_extraction_hero"}><span>矯正相談を予約する<span className={styles.srOnly}>（新しいタブで開きます）</span></span><ArrowUpRight size={19} strokeWidth={1.5} aria-hidden="true" /></a>
              <a href="#non-extraction-doctor" className={styles.heroTextLink}>院長の治療への考え方 <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <p className={styles.heroNote}>抜歯前の矯正相談・セカンドオピニオンを受け付けています。</p>
          </div>
        </div>
        <div className={styles.heroBottom}><span>NON-EXTRACTION ORTHODONTICS</span><span>F DENTAL OFFICE / TOYOSU</span></div>
      </section>
      <TreatmentAnswer path="/orthodontics/non-extraction" />

      <nav className={styles.sectionNav} aria-label="このページの内容">
        {navigation.map(([number, label, href]) => <a key={href} href={href}><span>{number}</span>{label}<ArrowDown size={12} aria-hidden="true" /></a>)}
      </nav>

      <section className={styles.concerns} aria-labelledby="non-extraction-concerns-title">
        <div className={styles.sectionIntro}>
          <p className={styles.eyebrow}>YOUR CONCERNS</p>
          <h2 id="non-extraction-concerns-title">抜歯を提案されて、<br />迷っている方へ。</h2>
          <p>ご自身の歯、お子さまの歯。<br />大切な歯だからこそ、決める前に確認しておきたいことがあります。</p>
        </div>
        <div className={styles.concernColumns}>
          {concerns.map(group => <div className={styles.concernGroup} key={group.title}>
            <p className={styles.smallLabel}>{group.label}</p><h3>{group.title}</h3>
            <ul>{group.items.map(item => <li key={item}><Check size={15} strokeWidth={1.5} aria-hidden="true" /><span>{item}</span></li>)}</ul>
          </div>)}
        </div>
      </section>

      <section id="non-extraction-policy" className={styles.policy} aria-labelledby="non-extraction-policy-title">
        <div className={styles.policyInner}>
          <div className={styles.policyLabel}><span className={styles.sectionNumber}>01</span><p className={styles.eyebrow}>OUR POLICY</p><p>歯を残す方針と、<br />丁寧な診断。</p></div>
          <div className={styles.policyCopy}>
            <h2 id="non-extraction-policy-title">20代前半までは、<br /><em>健康な永久歯を抜かない。</em></h2>
            <p>当院では、20代前半までの方に対して、歯を並べるスペースをつくる目的で、小臼歯などの健康な永久歯を抜く矯正治療は行いません。</p>
            <p>顎や歯列の成長、上下の前後関係、歯列の幅、奥歯の位置、噛み合わせなどを確認し、特殊なワイヤーとブラケット、マウスピース、付加装置、歯科矯正用アンカースクリューを組み合わせながら、歯を抜かずに並べる方法をご提案します。</p>
            <p>20代後半以降も最初から抜歯を前提にするのではなく、あらためてお口の状態を確認し、非抜歯治療を含めて治療方法を検討します。</p>
            <p className={styles.policyNote}>むし歯や歯周病などで保存が難しい歯、親知らずなど、歯を並べるスペースの確保以外を目的とした抜歯は対象外です。診断結果により、治療方針は患者さまごとに異なります。</p>
          </div>
        </div>
        <div className={styles.treatmentViews}>
          {[
            ['01', '健康な歯を残す', '歯を抜く前に、歯列全体でスペースを検討します。'],
            ['02', '方法を決めつけない', 'ワイヤーとマウスピースの両方から必要な方法を選びます。'],
            ['03', '噛み合わせまで診る', '前歯だけでなく、奥歯・顎の位置まで確認します。'],
          ].map(([number, title, body]) => <div key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></div>)}
        </div>
      </section>

      <DoctorIntroduction />

      <section id="non-extraction-methods" className={styles.methods} aria-labelledby="non-extraction-methods-title">
        <div className={styles.methodsHeading}>
          <div><p className={styles.eyebrow}>FOUR APPROACHES</p><h2 id="non-extraction-methods-title">歯を抜かずに並べる、<br />4つの考え方。</h2></div>
          <p>歯列全体、噛み合わせ、顎の位置。<br />お口の状態に合わせて、スペースのつくり方を検討します。</p>
        </div>
        <div className={styles.methodList}>
          {methods.map(method => <div className={styles.method} key={method.number}>
            <div className={styles.methodCopy}>
              <p className={styles.methodNumber}><span>{method.number}</span>METHOD</p>
              <h3>{method.title.split('\n').map(line => <span key={line}>{line}</span>)}</h3>
              <p>{method.body}</p>
              <ul className={styles.methodPoints}>{method.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
            <figure className={styles.methodFigure}>
              <Image src={`/images/pages/orthodontics/non-extraction/${method.image}`} alt={method.alt} width={1672} height={941} sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1200px) 46vw, 540px" />
              <figcaption>{method.caption}</figcaption>
            </figure>
          </div>)}
        </div>
        <p className={styles.figureNote}>図は治療の考え方を説明するための模式図です。実際の歯の移動や適応は、患者さまごとに異なります。</p>
        <Link className={styles.relatedTeens} href={preview ? "/design-review/teens-orthodontics" : "/orthodontics/teens"} target={preview ? "_top" : undefined}><div><p>FOR TEENS &amp; PARENTS</p><h3>中学生・高校生の矯正歯科</h3><span>成長期の今、歯並びとお口の働きを一緒に考える。</span></div><ArrowUpRight size={29} strokeWidth={1.3} aria-hidden="true" /></Link>
      </section>

      <section id="non-extraction-devices" className={styles.devices} aria-labelledby="non-extraction-devices-title">
        <div className={styles.container}>
          <div className={styles.sectionIntro}><p className={styles.eyebrow}>DEVICE SELECTION</p><h2 id="non-extraction-devices-title">歯を残すために、<br />必要な装置を組み合わせる。</h2><p>必要な歯の移動と、お口の状態に合わせて。<br />一つの装置だけに限定せず、治療方法を選択します。</p></div>
          <div className={styles.deviceColumns}>{devices.map(device => <div className={styles.device} key={device.number}>
            <div className={styles.deviceLabel}><span>{device.number}</span><p>{device.label}</p></div>
            <h3>{device.title.split('\n').map(line => <span key={line}>{line}</span>)}</h3><p className={styles.deviceLead}>{device.lead}</p><p className={styles.deviceBody}>{device.body}</p>
            <ul>{device.points.map(point => <li key={point}><Check size={14} aria-hidden="true" />{point}</li>)}</ul>
          </div>)}</div>
          <div className={styles.deviceClosing}><span aria-hidden="true" /><p>前歯を無理に前へ出さず、<br className={styles.mobileBreak} />口元のバランスに合う位置を目指します。</p></div>
        </div>
      </section>

      <section id="non-extraction-flow" className={styles.flow} aria-labelledby="non-extraction-flow-title">
        <div className={styles.flowHeading}><p className={styles.eyebrow}>CONSULTATION FLOW</p><h2 id="non-extraction-flow-title">まずは、選択肢を<br />知るところから。</h2><p>相談から治療方法のご説明まで、<br />一つずつ、丁寧に進めます。</p></div>
        <ol className={styles.steps}>{steps.map((step, index) => <li key={step.title}><span className={styles.stepNumber}>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}</ol>
      </section>

      <section id="non-extraction-fees" className={styles.fees} aria-labelledby="non-extraction-fees-title">
        <div className={styles.container}>
          <div className={styles.feeGrid}><div><p className={styles.eyebrow}>TREATMENT &amp; FEES</p><h2 id="non-extraction-fees-title">治療費・治療期間</h2><p className={styles.feeIntro}>矯正治療は自由診療です。<br />治療内容・費用・期間について、<br />検査結果をもとにご説明します。</p><Link className={styles.textLink} href="/price#adult-ortho">矯正治療の料金表を見る <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            <div className={styles.feeTable}><p className={styles.feeCaption}>代表的な治療費用 <span>保険適用外・税込</span></p><dl>{feeRows.map(row => <div key={row.label}><dt>{row.label}<span>{row.note}</span></dt><dd>{row.price}</dd></div>)}</dl><div className={styles.additionalFees}><h3>主な追加費用 <span>税込</span></h3><dl>{additionalFeeRows.map(row => <div key={row.name}><dt>{row.label}</dt><dd>{row.price}</dd></div>)}</dl></div><p className={styles.feeFine}>成人ワイヤー矯正の調整料は、24〜36回の場合、合計¥132,000〜¥198,000が目安です。成人マウスピース矯正は調整料を含みます。装置の組み合わせや適用する治療内容に応じた総額を、診断後にご案内します。</p></div>
          </div>
          <div className={styles.treatmentNotes}><div><h3>治療期間・保定について</h3><p>ワイヤー矯正は2〜3年、月1回・24〜36回程度の通院が目安です。マウスピース矯正は1〜2年、2〜3か月に1回程度の通院が目安です。治療後は2年以上を目安に保定を続けます。歯並びや装置の使い方によって期間・回数は異なり、保定のための通院は別途必要です。</p></div><div><h3>主なリスク・副作用</h3><p>歯根吸収（歯の根が短くなること）、歯肉退縮（歯ぐきが下がること）、治療中のむし歯・歯周病、治療後の後戻りなどが生じる可能性があります。お口の状態に応じた注意点をご説明します。</p></div></div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="non-extraction-faq-title">
        <div className={styles.faqHeading}><p className={styles.eyebrow}>QUESTIONS &amp; ANSWERS</p><h2 id="non-extraction-faq-title">よくある質問</h2><p>抜歯を提案された方から、<br />よくいただくご質問です。</p></div>
        <div className={styles.questions}>{questions.map((item, index) => <details key={item.q} className={styles.question} open={index === 0}><summary><span className={styles.qMark}>Q.</span><span>{item.q}</span><Plus size={19} strokeWidth={1.5} aria-hidden="true" /></summary><div className={styles.answer}><span>A.</span><p>{item.a}</p></div></details>)}</div>
      </section>

      <section className={styles.message} aria-labelledby="non-extraction-message-title"><div className={styles.container}>
        <p className={styles.eyebrow}>OUR COMMITMENT</p><h2 id="non-extraction-message-title">残した歯で、<br />これからも、心地よく噛めるように。</h2><div className={styles.messageCopy}><p>健康な永久歯を、できる限り残すこと。</p><p>前歯を無理に外側へ押し出さず、口元のバランスに合わせること。</p><p>歯並びだけでなく、噛み合わせと顎の位置まで整えること。</p></div><p className={styles.messageLast}>そのための選択肢を、<br className={styles.mobileBreak} />一緒に考えていきます。</p>
      </div></section>

    </article>
  );
}

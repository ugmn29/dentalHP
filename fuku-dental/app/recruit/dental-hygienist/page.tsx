import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { RecruitFrame, GuideLinks, publisher, pageMeta } from '../components/RecruitFrame';
import Entry from '../components/Entry';
import Requirements from '../components/Requirements';
import { jobPath, guidePath, team, guides, guideHref } from '../guide/catalog';
import { dh, dhPlans, dhPay, dhFixed } from '../hygienist';
import s from '../hiring.module.css';
import g from '../guide/editorial.module.css';

const title = '豊洲の歯科衛生士求人（正職員）｜週休2日・3日を選べます';
const description = '東京都江東区・豊洲駅徒歩2分。歯科衛生士の正職員を' + dh.openings + '名募集。'
  + dhPay + '、歩合給は別途支給。担当制のメンテナンス、小児矯正のMFTやホワイトニングの仕事を紹介します。LINE・フォームから医院見学も申し込めます。';
export const metadata = pageMeta(jobPath, title, description, team);

const schema = {
  '@type': 'JobPosting',
  title: '歯科衛生士',
  // 採用トップでこの職種の募集を始めた日。ページの追加や更新でリセットしない。
  datePosted: '2026-04-21',
  hiringOrganization: publisher,
  employmentType: 'FULL_TIME',
  totalJobOpenings: dh.openings,
  qualifications: '歯科衛生士免許',
  description: [
    '歯科衛生士免許をお持ちの方を正職員として' + dh.openings + '名募集します。豊洲駅6a出口から徒歩2分です。',
    '担当制のメンテナンス（1人' + dh.maintenance + '、1日約' + dh.visits + '人）、歯みがき指導、矯正診療の補助、小児のMFT、ホワイトニングに携わります。',
    dhPay + '。各月給に固定残業代' + dhFixed + 'を含み、超過分は別途支給します。歩合給は実績に応じて別途支給します。' + dh.trial,
    '平日' + dh.weekday.join('〜') + '、土日' + dh.weekend.join('〜') + '。各休憩60分。1か月単位の変形労働時間制（週平均40時間以内）。' + dh.closed + '休診。',
    '健康保険・厚生年金・雇用保険・労災保険。通勤手当は実費（上限20,000円）。',
  ].map(line => '<p>' + line + '</p>').join(''),
  jobLocation: {
    '@type': 'Place', name: clinic.name,
    address: {
      '@type': 'PostalAddress', addressCountry: 'JP', postalCode: clinic.postalCode,
      addressRegion: clinic.region, addressLocality: clinic.city, streetAddress: clinic.street + ' ' + clinic.building,
    },
  },
};

const work = [
  {
    title: '担当制のメンテナンス',
    photo: guides[0].photo,
    body: `お一人に${dh.maintenance}、1日${dh.visits}人ほどを担当します。「前に練習した奥歯の磨き方、家ではどうでしたか？」と、前回の続きから話せるのが担当制の良さです。`,
  },
  {
    title: '矯正歯科・小児のMFT',
    photo: guides[3].photo,
    body: '矯正診療の補助や装置に合わせた歯みがき指導を行います。小児矯正では、舌や唇の使い方を練習するMFT（口腔筋機能療法）にも携わり、保護者と一緒にお子さんの変化を追います。',
  },
  {
    title: 'ホワイトニング・審美',
    photo: guides[1].photo,
    body: 'どんな白さを目指したいか、いつまでに整えたいかを伺い、施術後のケアも一緒に考えます。ホワイトニングと自費・保険メンテナンスの売上に応じて、月給に歩合給が加わります。',
  },
];

export default function Hygienist() {
  return (
    <RecruitFrame path={jobPath} title="歯科衛生士の求人" schema={schema}>
      <section className={s.hero}>
        <div className={s.intro}>
          <div className={s.text}>
            <div className={s.kicker}>豊洲駅 徒歩2分　｜　正職員 {dh.openings}名募集</div>
            <h1>豊洲で働く、<br /><em>歯科衛生士</em>の求人</h1>
            <p>メンテナンスは担当制で、お一人に{dh.maintenance}。<br />矯正・審美の診療が多く、小児矯正のMFTも<br className={g.wide} />日々の診療で学べます。</p>
            <div className={s.action}>
              <a className={s.button} href="#entry">見学・応募する <ArrowRight aria-hidden /></a>
              <a className={s.minor} href="#requirements">給与・休日を見る <ArrowRight aria-hidden /></a>
            </div>
          </div>
          <figure className={s.group}>
            <Image src={team.src} alt={team.alt} width={2880} height={2160} preload />
            <figcaption>F dental office &nbsp; / &nbsp; Toyosu</figcaption>
          </figure>
        </div>
      </section>
      <div className={s.stats}>
        {dhPlans.map(plan => (
          <div key={plan.daysOff} className={s.fact}>
            <span>週休{plan.daysOff}日・月給</span>
            <strong><b>{plan.monthly / 10000}</b>万円〜</strong>
          </div>
        ))}
        <div className={s.fact}><span>どちらも歩合給あり</span><strong className={s.holiday}>祝日完全休み</strong></div>
        <div className={s.fact}><span>メンテナンス</span><strong>1日 約<b>{dh.visits}</b>人</strong></div>
      </div>
      <section className={g.feature}>
        <div className={s.label}>Our work</div>
        <h2 className={s.title}>豊洲院での歯科衛生士の仕事</h2>
        <div className={g.work}>
          {work.map(({ title, photo, body }) => (
            <div key={title}>
              <Image src={photo.src} alt={photo.alt} width={520} height={340} />
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <div className={g.learning}>
          <h3>診療で迷ったことを、<br className={g.wide} />次の一回に生かす。</h3>
          <div>
            <p>「お子さんは院内で練習できたけれど、家では続かない」。そんなとき、どんな言葉で保護者に伝えたらいいか。院長から直接学べるほか、院内勉強会や半年ごとの面談で、次に身につけたいことを相談できます。</p>
            <p>歯科衛生士を対象とした麻酔研修の受講費補助もあります。対象講座や条件は見学時にお尋ねください。</p>
            <Link className={g.link} href={guideHref('learning-mft')}>MFTを学べる医院の選び方 <ArrowRight aria-hidden /></Link>
          </div>
        </div>
      </section>
      <Requirements hygienistOnly />
      <section className={g.wrap}>
        <div className={s.label}>Career guide</div>
        <h2 className={s.title}>見学の前に、知りたいこと</h2>
        <GuideLinks />
        <div className={g.links}>
          <Link className={g.link} href={guidePath}>求人ガイド一覧 <ArrowRight aria-hidden /></Link>
          <Link className={g.link} href="/access">豊洲駅からの道順を写真で見る <ArrowRight aria-hidden /></Link>
        </div>
      </section>
      <Entry hygienistOnly />
    </RecruitFrame>
  );
}

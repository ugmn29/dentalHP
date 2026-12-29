import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { address, clinic } from '@/data/clinic';
import { RecruitFrame, GuideLinks, publisher, pageMeta } from '../components/RecruitFrame';
import Entry from '../components/Entry';
import JobOverview from './JobOverview';
import { jobPath, guidePath, team, guides, guideHref } from '../guide/catalog';
import { dh, dhPay, dhFixed } from '../hygienist';
import d from './job.module.css';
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
    photo: { src: '/images/pages/homepage/hero-processed/private-treatment-room-square.webp', alt: '院内の個室診療室' },
    body: `お一人に${dh.maintenance}、1日${dh.visits}人ほどを担当します。「前に練習した奥歯の磨き方、家ではどうでしたか？」と、前回の続きから話せるのが担当制の良さです。`,
  },
  {
    title: '矯正歯科・小児のMFT',
    photo: { src: '/images/pages/homepage/豊洲-小児歯科-こども矯正-歯並び-口腔内チェック.webp', alt: 'お子さんのお口の中を確認する様子' },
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
    <RecruitFrame path={jobPath} title="歯科衛生士の求人" schema={schema} pageStyle={d.shell}>
      <JobOverview>
        <section className={d.section} id="work">
          <div className={d.eyebrow}>Our work</div>
          <h2 className={d.heading}>豊洲院の歯科衛生士の仕事</h2>
          <div className={d.work}>
            {work.map(({ title, photo, body }, i) => (
              <article key={title}>
                <div>
                  <Image src={photo.src} alt={photo.alt} width={520} height={360} />
                  <span aria-hidden>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <aside className={d.training}>
            <div>
              <div className={d.eyebrow}>Learning</div>
              <h3>お子さんの「できた」を、<br />おうちでも。</h3>
            </div>
            <div>
              <p>院内でできた練習が、家では続かない。そんなとき、保護者にどう伝えるか。小児矯正のMFTを実践しながら、院長から直接学んだり、院内勉強会で相談したりできます。半年ごとの面談では、次に身につけたいことも相談できます。</p>
              <p>歯科衛生士を対象とした麻酔研修の受講費補助があります。対象講座や条件は見学時にお尋ねください。</p>
              <Link className={d.textLink} href={guideHref('learning-mft')}>MFTを学べる医院の選び方 <ArrowRight aria-hidden /></Link>
            </div>
          </aside>
        </section>
      </JobOverview>
      <section className={d.section + ' ' + d.guides} id="guides">
        <div>
          <div className={d.eyebrow}>Career guide</div>
          <h2 className={d.heading}>見学の前に、<br />知りたいこと。</h2>
          <Link className={d.textLink} href={guidePath}>求人ガイド一覧 <ArrowRight aria-hidden /></Link>
        </div>
        <GuideLinks />
      </section>
      <section id="access" className={d.access}>
        <div className={d.section}>
          <Image src={guides[4].photo.src} width={400} height={440} alt={guides[4].photo.alt} />
          <div>
            <div className={d.eyebrow}>Access</div>
            <h2 className={d.heading}>豊洲駅から、徒歩2分。</h2>
            <p className={d.place}><MapPin aria-hidden />{address}<br />{clinic.building}</p>
            <p>東京メトロ有楽町線の6a出口から、青い「VOLVO」の看板を目印にお越しください。ビルの1階に入り、セブン-イレブンの右奥が当院です。</p>
            <div className={d.route}>
              <Link className={g.link} href="/access">写真で道順を見る <ArrowRight aria-hidden /></Link>
              <Link className={g.link} href={guideHref('toyosu-commute')}>銀座・東京駅・千葉方面からの通勤 <ArrowRight aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>
      <div className={d.entry}>
        <Entry hygienistOnly />
      </div>
    </RecruitFrame>
  );
}

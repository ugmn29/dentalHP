import { clinic } from '@/data/clinic';
import { RecruitFrame, GuideLinks, Visit, pageMeta, publisher } from '../components/RecruitFrame';
import { guides, guidePath, guideTitle, guideHref, room } from './catalog';
import s from '../hiring.module.css';
import g from './editorial.module.css';

const description = '歯科衛生士の求人票の読み方、週休3日と週休2日の給与比較、矯正歯科の仕事、小児矯正のMFT、豊洲への通勤を当院の例で紹介します。';
export const metadata = pageMeta(guidePath, guideTitle + '｜医院見学と働き方', description, room);
const schema = {
  '@type': 'CollectionPage', name: guideTitle, description, publisher, inLanguage: 'ja',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: guides.map(({ heading, slug }, i) => ({
      '@type': 'ListItem', position: i + 1, name: heading.join(''), url: clinic.url + guideHref(slug),
    })),
  },
};

export default function GuideIndex() {
  return (
    <RecruitFrame path={guidePath} title={guideTitle} schema={schema}>
      <div className={g.cover}>
        <div className={g.wrap}>
          <div className={s.label}>Career guide</div>
          <h1>{guideTitle}</h1>
          <p>求人票を開いたとき、どこから見ていますか。<br />お休みの取り方も、患者さんと過ごす時間も、豊洲院の例で比べてみてください。</p>
        </div>
      </div>
      <section className={g.wrap}>
        <h2 className={s.label}>気になるテーマから読む</h2>
        <GuideLinks />
        <Visit question="気になるテーマをひとつ選んで、見てみたい場面をお知らせください。" />
      </section>
    </RecruitFrame>
  );
}

import { clinic, tel } from '@/data/clinic';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { priceCategories } from '@/data/price-list';
import { ORTHODONTIC_FEES } from '@/data/orthodontics-fees';
import { WEB_RESERVATION_URL } from '@/lib/reservation';
import styles from './support.module.css';

const pediatricPrices = priceCategories.find(category => category.id === 'kids-ortho')?.items ?? [];
const consultationPrices = ['相談', '検査', '調整料']
  .map(name => pediatricPrices.find(item => item.name === name))
  .filter(item => item !== undefined);

export function SupportSections({ preview = false }: { preview?: boolean }) {
  return (
    <>
      <section id="treatment-info" className={`${styles.section} ${styles.treatment}`} aria-labelledby="treatment-heading">
        <div className={styles.container}>
          <div className={styles.infoGrid}>
            <div className={styles.infoIntro}>
              <p className={styles.eyebrow}>TREATMENT &amp; FEES</p>
              <h2 id="treatment-heading" className={styles.heading}>治療費・治療期間</h2>
              <p className={styles.lead}>治療の方法、費用、通院の見通し。<br />納得して選べるように、一つずつご説明します。</p>
              <Link className={styles.textLink} href="/price#kids-ortho">小児矯正の料金表を見る <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className={styles.feePanel}>
              <div className={styles.feePanelHeading}>
                <h3>中高生の矯正治療</h3>
                <span>自由診療（保険適用外）・税込</span>
              </div>
              <dl className={styles.consultationFees}>
                {consultationPrices.map(item => (
                  <div key={item.name}><dt>{item.name}</dt><dd>{item.price}</dd></div>
                ))}
              </dl>
              <dl className={styles.treatmentFee}>
                <dt>永久歯列のワイヤー矯正</dt>
                <dd>{ORTHODONTIC_FEES.permanentWire}</dd>
              </dl>
              <p className={styles.feeNote}>歯の生え方や治療範囲によって費用が異なります。装置の選択と適用する料金は、検査結果をもとにご案内します。</p>
              <div className={styles.duration}>
                <div><h4>治療期間・通院について</h4><p>永久歯列のワイヤー矯正は2〜3年、月1回・24〜36回程度の通院が目安です。治療後は2年以上を目安に保定を続けます。歯並びや成長の状態によって期間・回数は異なり、保定のための通院は別途必要です。</p></div>
              </div>
            </div>
          </div>
          <div className={styles.risks}>
            <h3>治療に伴う主なリスク・副作用</h3>
            <p>歯根吸収（歯の根が短くなること）、歯肉退縮（歯ぐきが下がること）、治療中のむし歯・歯周病、治療後の後戻りなどが生じる可能性があります。お口の状態に応じた注意点と対策をご説明します。</p>
          </div>
        </div>
      </section>

      <section id="teen-consultation" className={styles.consultation} aria-labelledby="teen-consultation-heading">
        <div className={styles.consultationInner}>
          <div className={styles.consultationCopy}>
            <p className={styles.eyebrow}>LET’S TALK ABOUT YOUR SMILE</p>
            <h2 id="teen-consultation-heading" className={styles.heading}>この先も、自分の歯で。<br />まずは、今の状態を<br className={styles.mobileBreak} />知るところから。</h2>
            <p>相談だけでも構いません。<br />お子さまの気持ちと、保護者の方の思いをお聞かせください。</p>
          </div>
          <div className={styles.consultationActions}>
            <a className={styles.bookingButton} href={WEB_RESERVATION_URL} target="_blank" rel="noopener noreferrer" data-analytics-location={preview ? "teens_preview_consultation" : "teens_consultation"}>
              <span>矯正相談を予約する<span className={styles.visuallyHidden}>（新しいタブで開きます）</span></span><ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a className={styles.phoneLink} href={tel}><span>{clinic.phone}</span></a>
            <p className={styles.clinicNote}>{clinic.name}<br />豊洲駅 6a出口から徒歩2分</p>
          </div>
        </div>
      </section>
    </>
  );
}

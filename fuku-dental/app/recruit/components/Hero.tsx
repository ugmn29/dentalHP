import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { dh, dhPlans } from '../hygienist';
import s from '../hiring.module.css';

export default function Hero() {
  return (
    <>
      <section className={s.hero}>
        <div className={s.intro}>
          <div className={s.text}>
            <div className={s.kicker}>歯科衛生士 {dh.openings}名募集　｜　豊洲駅 徒歩2分</div>
            <h1>
              お一人に、<em>{dh.maintenance}。</em>
              <br />
              ゆっくり話せる診療を。
            </h1>
            <p>
              メンテナンスは担当制で、1日{dh.visits}人ほど。
              <br />
              前回からの小さな変化を、患者さんと一緒に
              <br />
              確かめる時間を大切にしています。
            </p>
            <div className={s.action}>
              <a className={s.button} href="#entry">
                見学を相談する <ArrowRight aria-hidden />
              </a>
              <a className={s.minor} href="#requirements">
                募集要項を見る <ArrowRight aria-hidden />
              </a>
            </div>
          </div>
          <figure className={s.group}>
            <Image
              src="/images/recruit/team.jpg"
              width={2880}
              height={2160}
              alt="豊洲プライムスクエア院の待合室で並ぶスタッフと院長"
              preload
            />
            <figcaption>F dental office &nbsp; / &nbsp; Toyosu</figcaption>
          </figure>
        </div>
      </section>
      <div className={s.stats}>
        {dhPlans.map((plan) => (
          <div key={plan.daysOff} className={s.fact}>
            <span>週休{plan.daysOff}日・月給</span>
            <strong>
              <b>{plan.monthly / 10000}</b>万円〜
            </strong>
          </div>
        ))}
        <div className={s.fact}>
          <span>どちらも歩合給あり</span>
          <strong className={s.holiday}>祝日完全休み</strong>
        </div>
        <div className={s.fact}>
          <span>月の総残業時間</span>
          <strong>
            <b>{dh.overtimeHoursActual}</b>時間程度
          </strong>
        </div>
      </div>
    </>
  );
}

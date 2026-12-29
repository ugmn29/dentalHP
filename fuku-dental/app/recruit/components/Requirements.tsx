'use client';

import { useState, type ReactNode } from 'react';
import { address, clinic } from '@/data/clinic';
import { dh, dhPlans, yen } from '../hygienist';
import s from '../hiring.module.css';

type Row = [string, ReactNode];

function Conditions({ rows }: { rows: Row[] }) {
  return (
    <dl className={s.conditions}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Props = {
  hygienistOnly?: boolean;
  selection?: { index: number; onSelect: (index: number) => void };
};

export default function Requirements({ hygienistOnly = false, selection }: Props) {
  const [localIndex, setLocalIndex] = useState(0);
  const index = selection?.index ?? localIndex;
  const setIndex = selection?.onSelect ?? setLocalIndex;
  const plan = dhPlans[index];
  const location = clinic.name + '（変更の範囲：医院が指定する場所）';
  const pay: Row[] = [
    ['基本給', yen(plan.base)],
    ['評価手当', yen(plan.merit)],
    ['役職手当', yen(plan.position)],
    ['精勤手当', yen(plan.attendance)],
    ['固定残業代（' + dh.overtimeHours + '時間）', yen(dh.overtimePay)],
  ];
  const hygienist: Row[] = [
    [
      '歩合給',
      'ホワイトニング・自費メンテナンス・保険メンテナンスの売上に応じて別途支給します。支給額は実績によって変わります。',
    ],
    [
      '休日・休暇',
      <>
        <strong>
          週休{plan.daysOff}日（火曜＋他{plan.daysOff - 1}日）
        </strong>
        。祝日完全休み。年間休日{dh.minimumAnnualDaysOff}日以上。希望休はスタッフ同士でシフトを調整します。有給休暇も取得できます。
        <br />
        年末年始（12/29〜1/3）、GW・夏季・シルバーウィーク休暇あり。
      </>,
    ],
    [
      '勤務時間',
      <>
        平日　{dh.weekday.join('〜')}（休憩13:00〜14:00）
        <br />
        土日　{dh.weekend.join('〜')}（休憩12:00〜13:00）
        <br />
        1か月単位の変形労働時間制（週平均40時間以内）
      </>,
    ],
    ['試用期間', dh.trial],
    [
      '勤務地',
      <>
        {address} {clinic.building}
        <br />
        豊洲駅 6a出口から徒歩2分
        <br />
        変更の範囲：医院が指定する場所
      </>,
    ],
  ];
  const assistant: Row[] = [
    ['雇用形態', '正社員（試用期間6ヶ月・賃金は基準額より5,000円減額）'],
    ['勤務地', location],
    [
      '勤務時間',
      <>
        平日 9:40 – 19:15 ／ 土日 8:40 – 17:15
        <br />
        <span className="muted">休憩 60分</span>
      </>,
    ],
    ['休日', '週休2日制（法定休日：火曜＋シフト週1日）／年末年始（12/29–1/3）'],
    ['基本給', '230,000円'],
    ['固定残業代', '月額45,000円（月30時間分／超過分は別途支給）'],
    [
      '諸手当',
      '役職手当（チーフ10,000円／副チーフ5,000円）／精勤手当10,000円／通勤手当 実費（上限20,000円）',
    ],
    [
      'インセンティブ',
      '診療補助・受付・秘書・SNS/広報まで幅広く ／ 初診カウンセリングと電話対応で医院の入口を担う ／ 歩合：物販 2% / カウンセリング成約 / 家族紹介・口コミ 500円/件',
    ],
  ];
  const benefits: Row[] = [
    [
      '昇給・賞与',
      <>
        昇給 年1回（4月）／ 賞与 年2回（7月・12月）<span className="muted">業績・勤務成績により</span>
      </>,
    ],
    ['社会保険', '健康保険・厚生年金・雇用保険・労災保険'],
    ['定年', '65歳（希望者は70歳まで継続雇用）'],
  ];

  return (
    <section id="requirements" className={s.pale}>
      <div className={s.narrow}>
        <div className={s.label}>Working conditions</div>
        <h2 className={s.title}>歯科衛生士の募集要項</h2>
        <p className={s.copy}>
          正職員を{dh.openings}名募集しています。歯科衛生士免許をお持ちの方が対象です。
        </p>
        <div className={s.tabs} role="group" aria-label="勤務日数を切り替える">
          {dhPlans.map(({ daysOff }, i) => (
            <button type="button" key={daysOff} aria-pressed={i === index} onClick={() => setIndex(i)}>
              週休{daysOff}日・週{7 - daysOff}日勤務
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.pay}>
            月給 <b>{plan.amount}</b>{plan.unit} ＋ 歩合給
          </div>
          <dl className={s.breakdown} aria-label="月給下限の内訳">
            {pay.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={s.fine}>
          上記は月給{yen(plan.monthly)}の内訳です。通常勤務の場合、この金額を最低保証します。
          月給は経験・能力を考慮して決定します。固定残業代は残業の有無にかかわらず支給します。月
          {dh.overtimeHours}
          時間の超過分、法定計算による不足額、法定休日労働・深夜労働の割増賃金は別途支給します。
        </p>
        <Conditions rows={hygienist} />
        <details className={s.extra}>
          <summary>歯科衛生士の通勤手当・福利厚生</summary>
          <Conditions rows={[['通勤手当', '実費（上限20,000円）'], ...benefits]} />
          <Benefits />
        </details>
        {!hygienistOnly && (
          <details className={s.extra} id="assistant">
            <summary>歯科助手・受付の募集要項</summary>
            <Conditions rows={[...assistant, ...benefits]} />
            <Benefits />
          </details>
        )}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <ul>
      <li>ルーペ（拡大鏡）：医院負担で貸与</li>
      <li>スタッフ還元プール制度：月2,000円/人を積立、年1回（12月）均等分配</li>
      <li>インフルエンザワクチン：全額補助</li>
      <li>出産お祝い金 100,000円 ／ 復職祝い金 100,000円</li>
      <li>自費診療スタッフ割引（本人のみ・材料費実費）</li>
    </ul>
  );
}

// 歯科衛生士の正職員のみ。週休ごとの下限を手当の合計から表示する。
export const dh = {
  openings: 3,
  closed: '火曜日・祝日',
  weekday: ['9:40', '19:00'],
  weekend: ['8:40', '17:10'],
  trial: '試用期間6ヶ月。期間中も給与・支給条件は同じです。',
  minimumAnnualDaysOff: 120,
  overtimeHoursActual: 1,
  visits: 8,
  maintenance: '45〜60分',
  overtimePay: 25000,
  overtimeHours: 10,
  plans: [
    { daysOff: 2, base: 220000, merit: 55000, position: 10000, attendance: 10000, monthlyMax: 350000 },
    { daysOff: 3, base: 176000, merit: 58000, position: 8000, attendance: 8000, monthlyMax: null },
  ],
} as const;

export const yen = (amount: number) => amount.toLocaleString('ja-JP') + '円';
export const dhPlans = dh.plans.map((p) => {
  const monthly = p.base + p.merit + p.position + p.attendance + dh.overtimePay;
  const amount = p.monthlyMax ? `${monthly / 10000}〜${p.monthlyMax / 10000}` : String(monthly / 10000);
  const unit = p.monthlyMax ? '万円' : '万円〜';
  return { ...p, monthly, amount, unit, summary: `週休${p.daysOff}日で月給${amount}${unit}` };
});
export const actualOvertime = `月の総残業時間は${dh.overtimeHoursActual}時間程度です。`;
export const dhTitle = `【歯科衛生士${dh.openings}名募集】祝日休み`;
export const dhPay = dhPlans.map((p) => p.summary).join('／');
export const dhFixed = `${yen(dh.overtimePay)}（月${dh.overtimeHours}時間分）`;
export const dhDescription = `${dhTitle}｜豊洲駅徒歩2分。${dhPay}。歩合給は別途支給。メンテナンスは${dh.maintenance}、平日の定時は${dh.weekday[1]}です。医院見学も歓迎します。`;

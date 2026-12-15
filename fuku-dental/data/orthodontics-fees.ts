// Clinic-approved treatment ranges, shared by the fee table and treatment pages.
export const ORTHODONTIC_FEES = {
  permanentWire: '¥770,000〜¥990,000',
  adultAligner: '¥550,000〜¥990,000',
} as const;

export const kidsFees = { preortho: 132000, expander: 495000 } as const;
export const yen = (price: number) => price.toLocaleString('ja-JP') + '円';
export const applianceChange =
  '小児矯正のトータルフィー制度では、同じ治療計画での調整料は総額に含まれます。装置を変更するときは、支払い済みの装置代を差し引きます。例えば、プレオルソと付加装置の' +
  yen(kidsFees.preortho) + 'をお支払い済みで、拡大床（' + yen(kidsFees.expander) +
  '）へ移る場合、お支払いいただくのは差額の' + yen(kidsFees.expander - kidsFees.preortho) +
  'です。変更後の合計は' + yen(kidsFees.expander) + 'です（すべて税込）。';

import { ORTHODONTIC_FEES, kidsFees } from './orthodontics-fees';

export const warrantyTerms = '保証の対象・適用条件は、治療開始前に書面で個別にご案内します。';
export const implantWarranty = { name: '10年保証', price: '¥33,000', note: warrantyTerms };
export const warrantyText = 'インプラントの10年保証は33,000円（税込）です。' + warrantyTerms;

export type PriceItem = {
  name: string;
  price: string;
  note?: string;
};

export type PriceCategory = {
  id: string;
  title: string;
  items: PriceItem[];
};

export const restorationFees = {
  emaxInlay: '¥77,000',
  goldInlay: '¥132,000',
  zirconiaCrown: '¥143,000',
  goldMolarCrown: '¥220,000',
} as const;

export const whiteningFees = {
  officeThree: '¥99,000',
  dual: '¥66,000',
  home: '¥36,500',
  office: '¥36,500',
  internal: '¥44,000',
} as const;

export const priceCategories: PriceCategory[] = [
  {
    id: 'lab-work',
    title: '技工物',
    items: [
      { name: '仮歯', price: '¥5,500' },
    ],
  },
  {
    id: 'anterior-prosthetics',
    title: '前歯補綴',
    items: [
      { name: 'ジルコニアセラミック', price: '¥176,000' },
      { name: 'ジルコニア', price: restorationFees.zirconiaCrown },
    ],
  },
  {
    id: 'posterior-prosthetics',
    title: '大臼歯補綴',
    items: [
      { name: 'ハイブリッド', price: '¥143,000' },
      { name: 'ジルコニア', price: restorationFees.zirconiaCrown },
      { name: 'ゴールド', price: restorationFees.goldMolarCrown },
    ],
  },
  {
    id: 'inlay-onlay',
    title: 'インレー・アンレー',
    items: [
      { name: 'e-max', price: restorationFees.emaxInlay },
      { name: 'ゴールド', price: restorationFees.goldInlay },
    ],
  },
  {
    id: 'cr',
    title: '修復',
    items: [
      { name: 'ダイレクトボンディング', price: '¥44,000' },
    ],
  },
  {
    id: 'kids-ortho',
    title: '小児矯正（3歳〜18歳）',
    items: [
      { name: '検査', price: '¥0' },
      { name: '相談', price: '¥0' },
      { name: '調整料', price: '¥0' },
      { name: 'プレオルソ+付加装置', price: '¥' + kidsFees.preortho.toLocaleString('ja-JP') },
      { name: '拡大床', price: '¥' + kidsFees.expander.toLocaleString('ja-JP') },
      { name: 'マウスピース矯正（混合歯列期）', price: '¥660,000' },
      { name: 'ワイヤー矯正（混合歯列期）', price: '¥660,000' },
      { name: 'ワイヤー矯正（永久歯列）', price: ORTHODONTIC_FEES.permanentWire, note: '歯の生え方や治療範囲によって異なります。' },
    ],
  },
  {
    id: 'adult-ortho',
    title: '成人矯正（19歳以上〜全ての歯の移動）',
    items: [
      { name: '検査', price: '¥11,000' },
      { name: '診断・治療計画説明', price: '¥22,000' },
      { name: 'マウスピース矯正', price: ORTHODONTIC_FEES.adultAligner, note: '調整料込み。症状や付加装置の有無により異なります。検査・診断料は別途かかります。' },
      { name: 'ワイヤー矯正', price: '¥935,000', note: '月々の調整料は別途かかります。' },
      { name: 'ホワイトワイヤー使用の場合', price: '¥110,000' },
      { name: '毎月調整料', price: '¥5,500 / 月', note: '24回〜36回を目安にかかります。' },
      { name: '便宜抜歯（必要な場合）', price: '¥7,700 / 本' },
      { name: 'アンカースクリュー（必要な場合）', price: '¥44,000 / 本' },
    ],
  },
  {
    id: 'implant',
    title: 'インプラント',
    items: [
      { name: '簡単', price: '¥495,000' },
      { name: '難症例', price: '¥595,000' },
      implantWarranty,
    ],
  },
  {
    id: 'surgery',
    title: '歯を残す治療',
    items: [
      { name: 'クラウンレングスニング', price: '¥55,000' },
      { name: 'MTM', price: '¥55,000' },
    ],
  },
  {
    id: 'whitening',
    title: 'ホワイトニング',
    items: [
      { name: 'オフィスホワイトニング３回', price: whiteningFees.officeThree },
      { name: 'オフィスホワイトニング＋ホームホワイトニング', price: whiteningFees.dual },
      { name: 'ホームホワイトニング', price: whiteningFees.home },
      { name: 'オフィスホワイトニング', price: whiteningFees.office },
      { name: 'ウォーキングブリーチ', price: whiteningFees.internal },
    ],
  },
  {
    id: 'cleaning',
    title: 'クリーニング',
    items: [
      { name: 'エアフロー', price: '¥8,800' },
    ],
  },
  {
    id: 'iv-sedation',
    title: '静脈内鎮静',
    items: [
      { name: '静脈内鎮静', price: '¥99,000' },
    ],
  },
  {
    id: 'metal-denture',
    title: '金属床義歯',
    items: [
      { name: '総義歯', price: '¥550,000' },
      { name: '部分床義歯', price: '¥440,000' },
    ],
  },
];

export function getPriceCategory(id: string) {
  return priceCategories.find((category) => category.id === id);
}

export function getPriceCategories(ids: string[]) {
  return ids
    .map((id) => getPriceCategory(id))
    .filter((category): category is PriceCategory => Boolean(category));
}

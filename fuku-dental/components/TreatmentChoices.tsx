import Link from 'next/link';
import { getPriceCategory } from '@/data/price-list';

type Choices = {
  rows: [string, string, string][];
  steps: string[];
  next?: [string, string];
};

const adult = getPriceCategory('adult-ortho')?.items;
const wire = adult?.find(item => item.name === 'ワイヤー矯正');
const aligner = adult?.find(item => item.name === 'マウスピース矯正');
const orthodontics: Choices = {
  rows: [
    ['ワイヤー', (wire?.price ?? '') + '（調整料別）', '固定式。装置の周りを丁寧に磨く'],
    ['マウスピース', (aligner?.price ?? '') + '（調整料込み）', '取り外し式。決められた時間の装着が必要'],
  ],
  steps: ['検査・診断で歯の移動量を確認', '装置を選び、通院しながら歯を移動', '保定装置で歯の位置を維持'],
  next: ['/price#adult-ortho', '成人矯正の検査・診断料と調整料'],
};

const comparisons: Record<string, Choices> = {
  '/orthodontics': orthodontics,
  '/mouthpiece': orthodontics,
  '/oral-education': {
    rows: [
      ['口育', '噛む・飲み込む・唇を閉じる動きの発達', '食べるときや眠るときの様子を確認'],
      ['小児矯正', '歯並びと噛み合わせ', '成長や生え替わりに合わせて治療時期を判断'],
    ],
    steps: ['家庭での様子を伺う', '舌や唇の動きと噛み合わせを確認', 'ご家庭で練習し、再診で変化を確認'],
    next: ['/kidsortho', '小児矯正の相談と装置の選択'],
  },
  '/kidsortho': {
    rows: [
      ['経過観察', '成長や永久歯の生え方を待てる', '次に確認する歯と再診時期を決める'],
      ['早期治療', '顎のずれや歯ぐきへの負担が続く', '何をいつまでに改善するかを共有する'],
    ],
    steps: ['気になる噛み方や癖の相談', '必要な検査を行い、時期・方法・費用を共有', '経過観察または治療の後、生え替わりを再評価'],
    next: ['/kidsortho/cost', '小児矯正の料金と差額'],
  },
  '/implant': {
    rows: [
      ['インプラント', '隣の歯に支えを求めない固定式', '手術の可否、治癒期間、清掃方法'],
      ['ブリッジ', '隣の歯などを支えにする固定式', '支えの歯を削る量と負担'],
      ['入れ歯', '外して手入れできる', '留め具の位置と装着時の違和感'],
    ],
    steps: ['CTなどで骨と神経の位置を確認', '手術後に骨との結合を待ち、人工歯を装着', '噛み合わせと歯ぐきの状態を定期的に確認'],
    next: ['/implant/cost', 'インプラントの費用と保証条件'],
  },
  '/ceramic': {
    rows: [
      ['インレー', '欠けた部分を補う', '残っている歯の壁や厚み'],
      ['クラウン', '歯全体を覆って形を補う', '土台の強度と歯を削る量'],
    ],
    steps: ['歯のひびとむし歯を検査', '形と色を決めて型取り', '装着後に噛み合わせや境目を確認'],
    next: ['/ceramic/cost', '部位・材料別の料金'],
  },
  '/whitening': {
    rows: [
      ['オフィス', '歯科医院で施術を受ける', '通院日としみる症状'],
      ['ホーム', '自宅でトレーと薬剤を使う', '使用時間とご自宅での管理'],
    ],
    steps: ['歯の色としみる症状を確認', '施術方法や日程を選択', '色の変化と知覚過敏の有無を確認'],
    next: ['/whitening/cost', '回数・方法別の費用'],
  },
  '/cavity': {
    rows: [
      ['経過観察', '表面に穴が開く前の段階など', '汚れを落とせるか、変化があるか'],
      ['修復治療', '欠けた歯の形や機能を補う必要がある', 'むし歯の深さと神経の状態'],
    ],
    steps: ['しみ方と深さを確認', '状態に合う予防や修復を選択', '再発しやすい部分を検診で確認'],
    next: ['/cavity/cost', 'むし歯の費用の目安'],
  },
  '/root-canal': {
    rows: [
      ['初めての治療', '根の内部の感染や炎症に対応', '神経の状態と根の形'],
      ['再根管治療', '治療済みの根の内部を再び清掃', '古い詰め物や土台を外す負担と歯のひび'],
    ],
    steps: ['画像と症状で原因を診断', '根の中を清掃・消毒して密封', '歯の形を修復し、経過を確認'],
    next: ['/root-canal/duration', '根管治療の回数と期間'],
  },
  '/periodontal': {
    rows: [
      ['基本治療', '歯垢・歯石の除去と歯磨きの見直し', '歯ぐきの出血や腫れの変化'],
      ['外科治療', '基本治療後も深い病変が残った場合に検討', '骨の状態と術後の手入れ'],
    ],
    steps: ['歯周ポケットや骨の状態を検査', '基本治療後に再検査', '必要な追加処置を検討し、定期管理へ'],
    next: ['/periodontal/cost', '歯周病の治療費'],
  },
  '/preventive': {
    rows: [
      ['家庭でのケア', '歯垢を毎日取り除く', '歯間の清掃と歯磨き剤の選択'],
      ['歯科医院のケア', '検査と歯石の除去', 'むし歯や歯周病のリスクの変化'],
    ],
    steps: ['歯と歯ぐきの検査', '必要な清掃と歯磨きの練習', '次の受診時期を相談'],
    next: ['/preventive/cost', '検診と清掃の費用'],
  },
  '/concerns/oral-surgery': {
    rows: [
      ['親知らず', '奥歯の周りが腫れる', '繰り返す頻度と隣の歯への影響'],
      ['顎関節', '口を開けると痛む', '口の開く範囲と食事への影響'],
      ['外傷', '歯をぶつけた・抜けた', 'すぐに連絡し、けがの時刻と状況を伝える'],
    ],
    steps: ['緊急性と症状を確認', '必要な画像検査や応急処置', '院内治療または専門機関への紹介を相談'],
    next: ['/surgery/tmj', '顎関節症の検査と治療'],
  },
};

export function TreatmentChoices({ path }: { path: string }) {
  const choices = comparisons[path];
  if (!choices) return null;
  const { rows, steps, next } = choices;
  return (
    <details className="mt-4 border-y border-[#ded8cb] py-3">
      <summary className="cursor-pointer font-medium">選択肢の比較と受診後の流れ</summary>
      <table className="my-4 w-full table-fixed text-left text-sm leading-6">
        <thead className="bg-white">
          <tr>
            <th scope="col" className="w-1/4 p-2">{path === '/concerns/oral-surgery' ? '相談内容' : '選択肢'}</th>
            <th scope="col" className="p-2">{choices === orthodontics ? '成人の装置代（税込）' : '目安'}</th>
            <th scope="col" className="p-2">確認すること</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, goal, point]) => (
            <tr key={name} className="border-b border-[#ded8cb] align-top">
              <th scope="row" className="p-2">{name}</th>
              <td className="break-words p-2">{goal}</td><td className="p-2">{point}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ol className="mb-3 list-decimal space-y-1 pl-5 text-sm leading-6">
        {steps.map(step => <li key={step}>{step}</li>)}
      </ol>
      {next && <Link href={next[0]} prefetch={false} className="text-sm text-[#395b45] underline underline-offset-4">{next[1]}</Link>}
    </details>
  );
}

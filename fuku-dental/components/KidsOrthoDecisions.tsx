import Link from 'next/link';
import { applianceChange, kidsFees, yen } from '@/data/orthodontics-fees';

const link = 'font-medium text-[#395b45] underline decoration-[#92ac9d] underline-offset-4';
const questions = [
  {
    title: '何歳で相談するとよいですか？',
    answer: '当院では、できれば4歳頃までに一度、歯並びと噛み合わせの確認をおすすめしています。前歯が反対に噛み合う、噛むと顎が横にずれるなど、気になることがあれば4歳を待たずにご相談ください。',
    href: '/kidsortho/timing', label: '年齢ごとの相談の目安',
  },
  {
    title: 'プレオルソと拡大床はどう選びますか？',
    answer: 'お口の使い方を練習したいのか、歯が並ぶ場所を作りたいのかで選択肢が変わります。診察では、噛み合わせ、歯列の幅、歯の生え替わり、ご家庭で続けられるかを一緒に確認します。',
    href: '/kidsortho/appliances', label: 'ほかの装置とも比較する', compare: true,
  },
  {
    title: 'すぐに装置が必要ですか？',
    answer: '相談した日に装置を始めるとは限りません。噛むたびに顎がずれる、前歯が歯ぐきに当たるなど、負担が続く場合は早めの対応を検討します。成長を待てる場合は、次の診察でどの歯の生え方や噛み方を確認するかをご説明します。',
    href: '/kidsortho/early-treatment', label: '早めに相談したい噛み合わせ',
  },
  {
    title: '途中で装置が変わったら、両方の費用がかかりますか？',
    answer: applianceChange,
    href: '/kidsortho/cost', label: '小児矯正の料金を確認する',
  },
  {
    title: '後戻りを防ぐためのMFTは、家でどう続けますか？',
    answer: '当院では、歯並びを整えた後も舌や唇の癖が残らないように、MFT（口腔筋機能療法）を重視しています。舌の位置や唇の閉じ方、飲み込み方を確認し、お子さまに必要な練習を診療室で試します。ご家庭では教わった動きと回数で取り組み、次の受診時に難しかった点を一緒に見直します。',
    href: '/kidsortho/mft-training', label: '舌と唇の練習例を見る',
  },
  {
    title: '他院で抜歯を勧められました。相談だけでもできますか？',
    answer: 'はい。セカンドオピニオンとしてご相談いただけます。レントゲンや治療計画書がお手元にあればお持ちください。抜歯を提案された理由を伺い、歯が並ぶスペース、顎の成長、前歯の傾き、歯を支える骨や歯ぐきへの負担を確認します。歯を残す方法と抜歯が必要な場合の両方をご説明します。',
    href: '/orthodontics/non-extraction', label: '抜歯前の矯正相談について',
  },
];

function ApplianceTable() {
  return (
    <table className="my-5 w-full table-fixed border-collapse text-left text-sm leading-6">
      <caption className="sr-only">プレオルソと拡大床の使い分けと費用</caption>
      <thead className="bg-[#f8f6f0]">
        <tr>
          <th scope="col" className="w-[22%] p-2">項目</th>
          <th scope="col" className="p-2"><Link className={link} href="/kidsortho/appliances/preortho">プレオルソ</Link></th>
          <th scope="col" className="p-2"><Link className={link} href="/kidsortho/appliances/expander">拡大床</Link></th>
        </tr>
      </thead>
      <tbody>
        {[
          ['目的', '舌の位置や唇の使い方を練習する', '歯列を広げ、歯が並ぶスペースを作る'],
          ['選ぶ目安', '舌や唇の動きと噛み合わせを確認', '歯列の幅と永久歯が生える余地を確認'],
          ['家庭で', '装着と指導されたお口の練習を続ける', '装着時間とネジを回す時期を指示どおりに守る'],
          ['税込', yen(kidsFees.preortho) + '（付加装置込み）', yen(kidsFees.expander)],
        ].map(([item, first, second]) => (
          <tr key={item} className="border-b border-[#e6e3dc] align-top">
            <th scope="row" className="p-2">{item}</th>
            <td className="p-2">{first}</td><td className="p-2">{second}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function KidsOrthoDecisions() {
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ title, answer }) => ({
      '@type': 'Question',
      name: title,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <section className="bg-white px-5 py-12 text-[#5a4d41] md:py-16" id="consultation-guide" aria-labelledby="consultation-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, '\\u003c') }} />
      <div className="mx-auto max-w-4xl">
        <h2 id="consultation-title" className="text-center font-serif text-2xl font-bold leading-relaxed md:text-3xl">小児矯正を決める前の6つの質問</h2>
        <div className="mt-8 divide-y divide-[#e6e3dc] border-y border-[#e6e3dc]">
          {questions.map(({ title, answer, href, label, compare }) => (
            <details key={href} className="group py-5" open={href === '/kidsortho/timing'}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold md:text-lg">
                {title}<span aria-hidden className="text-xl text-[#395b45] group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 leading-8">{answer}</p>
              {compare && <ApplianceTable />}
              <Link className={link + ' mt-3 inline-block text-sm'} href={href}>{label}</Link>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

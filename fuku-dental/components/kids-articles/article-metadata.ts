import { clinic } from '@/data/clinic';
import type { Metadata } from 'next';

export const siteName = clinic.name;
const origin = clinic.url;
export const articleInfo: Record<string, { path: string; label: string; description: string; image: string }> = {
  efline: { path: '/kidsortho/appliances/efline', label: 'EFライン', description: '子供のEFライン矯正の特徴、始める時期、装着時間、お手入れ、費用の確認方法を解説。舌や唇の練習との関係や、追加治療が必要になる場合もご紹介します。', image: 'tongue-position.jpg' },
  preortho: { path: '/kidsortho/appliances/preortho', label: 'プレオルソ', description: 'プレオルソの舌を支えるスコップ状の構造と3タイプの違いを解説。当院の装着時間・費用、洗っても白い場合や破れた場合の対応、お手入れ方法をご紹介します。', image: 'preortho-shape.jpg' },
  myobrace: { path: '/kidsortho/appliances/myobrace', label: 'マイオブレース', description: 'マイオブレースの装置とアクティビティの仕組み、K1・K2・K3、T4Kとの違い、費用を確認するときのポイントを解説。当院で使用する装置はプレオルソとEFラインです。', image: 'appliance-activities.png' },
  'early-treatment': { path: '/kidsortho/early-treatment', label: '早めに相談したい噛み合わせ', description: '受け口、顎の横ずれ、深い噛み合わせ、開咬、大きな出っ歯。早めに相談したい子どもの5つの噛み合わせをイラストで解説。当院ではできれば4歳くらいまでの相談をおすすめします。', image: 'bite-comparison.png' },
  timing: { path: '/kidsortho/timing', label: '小児矯正を始める時期', description: '小児矯正は何歳から相談・治療するのか。乳歯期、生え替わり期、永久歯列期の考え方と、経過観察・早期治療の違いを解説。できれば4歳くらいまでに一度ご相談ください。', image: 'bite-comparison.png' },
  'mft-training': { path: '/kidsortho/mft-training', label: 'MFTトレーニング', description: '子供のMFT（口腔筋機能療法）の目的と、舌・唇・飲み込み方のトレーニング一覧。スポット、ポッピング、あいうべ体操など、家庭で取り組む前に確認することを解説します。', image: 'mouth-training.jpg' },
};

export function breadcrumbItems(slug: string) {
  const info = articleInfo[slug];
  return [
    { label: 'ホーム', path: '/' }, { label: 'こども矯正', path: '/kidsortho' },
    ...(info.path.includes('/appliances/') ? [{ label: '矯正装置', path: '/kidsortho/appliances' }] : []),
    { label: info.label, path: info.path },
  ];
}

export function articleMetadata(slug: string, title: string): Metadata {
  const info = articleInfo[slug];
  const url = origin + info.path;
  return {
    title: `${title}｜${siteName}`, description: info.description,
    alternates: { canonical: url }, robots: { index: true, follow: true },
    openGraph: { title, description: info.description, url, siteName, type: 'article', locale: 'ja_JP',
      modifiedTime: '2026-12-15T00:00:00+09:00', images: [{ url: `${origin}/images/kidsortho/articles/${info.image}`, alt: info.label }] },
    twitter: { card: 'summary_large_image', title, description: info.description, images: [`${origin}/images/kidsortho/articles/${info.image}`] },
  };
}

export function articleSchema(slug: string, title: string) {
  const info = articleInfo[slug];
  const url = origin + info.path;
  const organization = { '@type': 'Organization', name: siteName, url: origin };
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': `${url}#article`, headline: title, description: info.description,
      mainEntityOfPage: url, inLanguage: 'ja-JP', dateModified: '2026-12-15T00:00:00+09:00',
      ...(['timing', 'mft-training'].includes(slug) ? {} : { datePublished: '2026-12-03T00:00:00+09:00' }),
      author: organization, publisher: organization, image: `${origin}/images/kidsortho/articles/${info.image}` },
    { '@type': 'BreadcrumbList', itemListElement: breadcrumbItems(slug).map((item, index) => ({
      '@type': 'ListItem', position: index + 1, name: item.label, item: origin + item.path,
    })) },
  ] };
}

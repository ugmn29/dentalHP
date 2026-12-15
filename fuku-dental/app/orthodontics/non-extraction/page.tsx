import type { Metadata } from 'next';
import NonExtractionContent from '../_components/non-extraction/NonExtractionContent';
import OrthodonticsPageShell from '../_components/OrthodonticsPageShell';

const title = '歯を抜かない矯正治療｜子ども・大人の非抜歯矯正｜豊洲のFデンタルオフィス';
const description = '矯正治療で永久歯の抜歯を提案された方へ。歯列全体や噛み合わせを確認し、ワイヤー・マウスピース・付加装置などから健康な歯を残す方法を検討します。院長の方針・治療方法・費用・期間をご案内。豊洲駅徒歩2分。';
const url = 'https://fshika.com/orthodontics/non-extraction';

export const metadata: Metadata = {
  title,
  description,
  keywords: '歯を抜かない矯正,非抜歯矯正,抜歯矯正 セカンドオピニオン,豊洲 矯正歯科,大人 非抜歯矯正,こども 非抜歯矯正',
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    locale: 'ja_JP',
    siteName: 'Fデンタルオフィス 豊洲プライムスクエア院',
    images: [{ url: 'https://fshika.com/images/og/homepage.png', width: 1200, height: 630, alt: 'Fデンタルオフィス 豊洲プライムスクエア院' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['https://fshika.com/images/og/homepage.png'],
  },
};

export default function Page() {
  return (
    <OrthodonticsPageShell path="/orthodontics/non-extraction" label="歯を抜かない矯正治療">
      <NonExtractionContent />
    </OrthodonticsPageShell>
  );
}

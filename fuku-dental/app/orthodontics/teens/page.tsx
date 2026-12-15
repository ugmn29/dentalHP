import type { Metadata } from 'next';
import TeensOrthodonticsContent from '../_components/teens/TeensOrthodonticsContent';
import OrthodonticsPageShell from '../_components/OrthodonticsPageShell';

const title = '中学生・高校生の矯正歯科｜健康な永久歯を抜かない方針｜豊洲のFデンタルオフィス';
const description = '中高生の健康な永久歯を、歯を並べるために抜かない方針です。歯並びと舌・唇・頬の働きを確認し、成長やお口の習慣に合わせた治療を考えます。治療方法・費用・期間をご案内。豊洲駅徒歩2分。';
const url = 'https://fshika.com/orthodontics/teens';

export const metadata: Metadata = {
  title,
  description,
  keywords: '中学生 矯正,高校生 矯正,中高生 矯正,非抜歯矯正,豊洲 矯正歯科,口腔筋機能療法',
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
    <OrthodonticsPageShell path="/orthodontics/teens" label="中学生・高校生の矯正歯科">
      <TeensOrthodonticsContent />
    </OrthodonticsPageShell>
  );
}

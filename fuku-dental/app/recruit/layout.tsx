import type { Metadata } from 'next';
import './recruit.css';
import { dhDescription, dhTitle } from './hygienist';

export const metadata: Metadata = {
  title: dhTitle + '｜採用情報｜Fデンタルオフィス 豊洲プライムスクエア院',
  description: dhDescription,
  keywords: '豊洲 歯科 求人,豊洲 歯医者 採用,歯科衛生士 求人 豊洲,歯科助手 求人 豊洲,歯科受付 求人 豊洲,Fデンタルオフィス 採用',
  openGraph: {
    title: dhTitle + '｜採用情報｜Fデンタルオフィス 豊洲プライムスクエア院',
    description: dhDescription,
    url: 'https://fshika.com/recruit',
    siteName: 'Fデンタルオフィス 豊洲プライムスクエア院',
    locale: 'ja_JP',
    type: 'website',
  },
  alternates: {
    canonical: 'https://fshika.com/recruit',
  },
};

export default function RecruitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

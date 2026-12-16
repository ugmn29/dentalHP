import { TreatmentAnswer } from '@/components/TreatmentAnswer';
import { faqCategories } from './questions';
import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AuthorBio } from '@/components/AuthorBio';
import QAContent from './QAContent';
import { PageImage } from '@/components/PageImage';
import { Home, ChevronRight, ArrowRight } from 'lucide-react';
import { RelatedPagesSection } from '@/components/RelatedPagesSection';
import { implantRelatedPages } from '@/data/related-pages';

export const metadata: Metadata = {
  title: 'インプラントQ&A よくある質問 | Fデンタルオフィス 豊洲プライムスクエア院',
  description:
    'インプラント治療に関するよくある質問を掲載。治療前の疑問、手術について、費用・支払い、治療後のメンテナンス、トラブル対処まで、カテゴリー別にわかりやすく回答しています。',
  keywords:
    'インプラント,よくある質問,FAQ,Q&A,インプラント治療,費用,痛み,メンテナンス,骨造成,歯科',
  alternates: {
    canonical: 'https://fshika.com/implant/qa',
  },
  openGraph: {
    title: 'インプラントQ&A よくある質問 | Fデンタルオフィス 豊洲プライムスクエア院',
    description: 'インプラント治療に関するよくある質問を掲載。治療前の疑問、費用・支払い、メンテナンス、トラブル対処までカテゴリー別に回答。',
    type: 'website',
    locale: 'ja_JP',
    url: 'https://fshika.com/implant/qa',
    siteName: 'Fデンタルオフィス 豊洲プライムスクエア院',
  },
};

/* ─── JSON-LD Structured Data ─── */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqCategories.flatMap(category => category.faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  }))),
};

export default function ImplantQAPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-white to-[#FDFBF7]">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center text-sm text-gray-600">
              <Link href="/" className="hover:text-[#395b45] flex items-center">
                <Home className="w-4 h-4 mr-1" />
                ホーム
              </Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <Link href="/implant" className="hover:text-[#395b45]">
                インプラント
              </Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <span className="text-[#395b45]">よくある質問</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-6 md:py-6 bg-[#FDFBF7]">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#2d4835] font-serif">
                インプラントよくある質問
              </h1>
              <PageImage path="/implant/qa" imageId="インプラントQA吹き出しイラスト" alt="インプラントよくある質問" />
              <div className="w-24 h-1 bg-[#395b45] mx-auto mb-8"></div>
              <p className="text-xl md:text-2xl mb-6 text-[#2d4835] font-medium">
                患者様からよくいただくご質問にお答えします
              </p>
              <p className="text-lg text-[#5A4D41] leading-relaxed">
                知りたい内容をカテゴリーから選べます
              </p>
            </div>
          </div>
        </section>
        <TreatmentAnswer path="/implant/qa" />

        <QAContent />

        {/* Related Links Section */}
        <section className="py-12 bg-[#FDFBF7]">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h3 className="text-xl font-bold text-[#2d4835] mb-6 text-center">インプラント治療についてもっと詳しく</h3>
              <RelatedPagesSection
                title="インプラント治療についてもっと詳しく"
                items={implantRelatedPages}
                currentPath="/implant/qa"
                className="rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Author Bio */}
        <section className="py-12 bg-[#FDFBF7]">
          <div className="container mx-auto px-4 max-w-4xl">
            <AuthorBio />
          </div>
        </section>

        {/* FAQ Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
        />
      </main>
      <Footer />
    </>
  );
}

'use client';

import { clinic, tel } from '@/data/clinic';
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, MessageCircleQuestion } from 'lucide-react';
import { WEB_RESERVATION_URL } from '@/lib/reservation';

import { faqCategories, type FAQ, type FAQCategory } from './questions';

/* ─── Accordion Item ─── */
function AccordionItem({ faq, isOpen, onToggle, index }: {
  faq: FAQ;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white hover:shadow-sm transition-shadow">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50/50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-[#2d4835] flex items-center gap-3 pr-4">
          <span className="w-8 h-8 rounded-full bg-[#395b45] text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
            Q
          </span>
          <span className="text-sm md:text-base">{faq.question}</span>
        </span>
        <ChevronRight
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-90' : ''
          }`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 pl-16">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-[#FF9F43] text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                A
              </span>
              <div>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
                {faq.link && (
                  <Link
                    href={faq.link.href}
                    className="inline-flex items-center gap-1 mt-3 text-sm text-[#395b45] font-semibold hover:underline"
                  >
                    {faq.link.label}
                    <ChevronRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Category Section ─── */
function CategorySection({ category, openIndices, onToggle }: {
  category: FAQCategory;
  openIndices: Set<string>;
  onToggle: (key: string) => void;
}) {
  const Icon = category.icon;

  return (
    <section className="mb-12 last:mb-0">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${category.color}15` }}
        >
          <Icon size={20} style={{ color: category.color }} />
        </div>
        <h2 className="text-xl md:text-2xl font-bold text-[#2d4835]">
          {category.title}
        </h2>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
          {category.faqs.length}件
        </span>
      </div>
      <div className="space-y-3">
        {category.faqs.map((faq, i) => {
          const key = `${category.id}-${i}`;
          return (
            <AccordionItem
              key={key}
              faq={faq}
              isOpen={openIndices.has(key)}
              onToggle={() => onToggle(key)}
              index={i}
            />
          );
        })}
      </div>
    </section>
  );
}

/* ─── Main QA Content Component ─── */
export default function QAContent() {
  const [openIndices, setOpenIndices] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const toggleItem = (key: string) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const expandAll = () => {
    const allKeys = new Set<string>();
    const categoriesToExpand = activeCategory
      ? faqCategories.filter((c) => c.id === activeCategory)
      : faqCategories;
    categoriesToExpand.forEach((cat) => {
      cat.faqs.forEach((_, i) => {
        allKeys.add(`${cat.id}-${i}`);
      });
    });
    setOpenIndices(allKeys);
  };

  const collapseAll = () => {
    if (activeCategory) {
      setOpenIndices((prev) => {
        const next = new Set(prev);
        faqCategories
          .filter((c) => c.id === activeCategory)
          .forEach((cat) => {
            cat.faqs.forEach((_, i) => {
              next.delete(`${cat.id}-${i}`);
            });
          });
        return next;
      });
    } else {
      setOpenIndices(new Set());
    }
  };

  const filteredCategories = activeCategory
    ? faqCategories.filter((c) => c.id === activeCategory)
    : faqCategories;

  const totalQuestions = faqCategories.reduce((sum, cat) => sum + cat.faqs.length, 0);

  return (
    <div className="bg-[#FDFBF7]" style={{ fontFamily: 'YuGothic, "Yu Gothic", sans-serif' }}>
      {/* Introduction */}
      <section className="py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2 shadow-sm border border-gray-100 mb-6">
            <MessageCircleQuestion size={18} className="text-[#FF9F43]" />
            <span className="text-sm font-semibold text-[#5A4D41]">
              全{totalQuestions}問のQ&Aをご用意
            </span>
          </div>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            インプラント治療に関して、患者様からよくお寄せいただくご質問をカテゴリー別にまとめました。
            治療前の不安や疑問の解消にお役立てください。
            こちらに掲載のない質問は、お気軽にお問い合わせください。
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="px-4 pb-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === null
                  ? 'bg-[#395b45] text-white shadow-md'
                  : 'bg-white text-[#5A4D41] border border-gray-200 hover:border-[#395b45]/30 hover:text-[#395b45]'
              }`}
            >
              すべて
            </button>
            {faqCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id === activeCategory ? null : cat.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-[#395b45] text-white shadow-md'
                      : 'bg-white text-[#5A4D41] border border-gray-200 hover:border-[#395b45]/30 hover:text-[#395b45]'
                  }`}
                >
                  <Icon size={14} />
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expand/Collapse Controls */}
      <section className="px-4 pb-4">
        <div className="max-w-3xl mx-auto flex justify-end gap-3">
          <button
            onClick={expandAll}
            className="text-xs text-[#395b45] hover:underline font-medium"
          >
            すべて開く
          </button>
          <span className="text-gray-300">|</span>
          <button
            onClick={collapseAll}
            className="text-xs text-[#395b45] hover:underline font-medium"
          >
            すべて閉じる
          </button>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          {filteredCategories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              openIndices={openIndices}
              onToggle={toggleItem}
            />
          ))}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm text-center">
            <div className="w-14 h-14 rounded-full bg-[#FF9F43]/10 flex items-center justify-center mx-auto mb-4">
              <MessageCircleQuestion size={28} className="text-[#FF9F43]" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#2d4835] mb-3">
              ご不明な点はございませんか？
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-6 max-w-lg mx-auto">
              こちらに掲載されていないご質問や、より詳しくお知りになりたいことがございましたら、
              お気軽に無料カウンセリングでご相談ください。院長が直接お答えいたします。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={tel}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#395b45] border-2 border-[#395b45] rounded-full font-bold hover:bg-[#395b45] hover:text-white transition-all"
              >
                {clinic.phone}
              </a>
              <a
                href={WEB_RESERVATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF9F43] text-white rounded-full font-bold hover:bg-[#e8903c] transition-all shadow-md"
              >
                無料カウンセリング予約
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

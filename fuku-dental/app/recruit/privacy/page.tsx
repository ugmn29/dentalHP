"use client";

import { clinic, tel, address } from '@/data/clinic';
import React from 'react';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';

export default function RecruitPrivacyPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#4A4A4A]">
      <Header />

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0a8a85] mb-4">
            プライバシーポリシー
          </h1>
          <p className="text-gray-600">見学・採用応募者向け 個人情報保護方針</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <p className="text-gray-700 leading-relaxed">
              Fデンタルオフィス 豊洲プライムスクエア院（以下「当院」といいます。）は、当院の見学・応募フォームを通じて取得する個人情報を、以下のとおり適切に取り扱います。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              1. 取得する個人情報
            </h2>
            <p className="text-gray-700 leading-relaxed">
              見学・応募のご希望、希望職種、お名前、返信先メールアドレス、任意でご記入いただいたメッセージを取得します。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              2. 利用目的
            </h2>
            <p className="text-gray-700 leading-relaxed">
              取得した個人情報は、見学の日程調整、ご質問への回答、採用選考およびこれらに関するご連絡のみに利用します。見学のお申し込みだけで選考を始めることはありません。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              3. 第三者への提供
            </h2>
            <p className="text-gray-700 leading-relaxed">
              受付と院内へのメール通知には、Cloudflare および Google のサービスを利用します。法令に基づく場合を除き、ご本人の同意なく第三者に提供することはありません。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              4. 保管期間
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>採用決定者：雇用期間中および退職後5年間</li>
              <li>不採用となった方：選考終了後3ヶ月以内に責任を持って廃棄いたします。</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              5. 開示・訂正・削除等の請求
            </h2>
            <p className="text-gray-700 leading-relaxed">
              ご本人からの個人情報の開示、訂正、削除等のご請求には、合理的な範囲で速やかに対応いたします。
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#0a8a85] mb-4 pb-2 border-b-2 border-[#0a8a85]">
              6. お問い合わせ窓口
            </h2>
            <div className="bg-[#FAFAFA] p-6 rounded-lg border border-[#0a8a85]/20">
              <div className="space-y-2 text-gray-700">
                <p className="font-semibold text-[#0a8a85]">{clinic.name}</p>
                <p>住所: 〒{clinic.postalCode} {address} {clinic.building}</p>
                <p>電話: <a href={tel} className="text-[#0a8a85] underline">{clinic.phone}</a></p>
                <p>メール: <a href="mailto:recruit@fshika.com" className="text-[#0a8a85] underline">recruit@fshika.com</a></p>
              </div>
            </div>
          </section>

          <section className="mt-12 text-right">
            <p className="text-gray-600">
              2026年5月1日 制定　2026年12月26日 改定
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

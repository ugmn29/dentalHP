"use client";

import { clinic, address, hoursText } from '@/data/clinic';
import React from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#4A4A4A]">
      <Header />

      <main className="container mx-auto px-4 py-16 max-w-4xl">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#2d4835] mb-4">
            プライバシーポリシー
          </h1>
          <p className="text-gray-600">個人情報保護方針</p>
        </div>

        {/* 本文 */}
        <div className="prose prose-lg max-w-none">
          {/* 前文 */}
          <section className="mb-12">
            <p className="text-gray-700 leading-relaxed">
              Fデンタルオフィス 豊洲プライムスクエア院（以下、「当院」といいます。）は、患者様の個人情報の保護に最大限の注意を払い、以下の方針に基づいて個人情報を適切に取り扱います。
            </p>
          </section>

          {/* 1. 個人情報の定義 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              1. 個人情報の定義
            </h2>
            <p className="text-gray-700 leading-relaxed">
              個人情報とは、氏名、生年月日、住所、電話番号、メールアドレス、診療記録など、特定の個人を識別できる情報をいいます。
            </p>
          </section>

          {/* 2. 個人情報の収集 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              2. 個人情報の収集
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当院は、以下の目的のために必要な範囲で個人情報を収集いたします。
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>歯科診療の提供</li>
              <li>診療予約の管理</li>
              <li>診療費用の請求および精算</li>
              <li>診療に関する説明および同意の取得</li>
              <li>診療録の作成および管理</li>
              <li>他の医療機関との連携</li>
              <li>診療に関するお問い合わせへの対応</li>
            </ul>
          </section>

          {/* 3. 個人情報の利用目的 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              3. 個人情報の利用目的
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold text-[#395b45] mb-2">院内での利用</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>患者様に提供する歯科医療サービス</li>
                  <li>医療保険事務</li>
                  <li>患者様に関する院内での情報共有</li>
                  <li>院内の管理運営業務</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#395b45] mb-2">院外への情報提供としての利用</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>他の医療機関等との連携</li>
                  <li>他の医療機関からの照会への回答</li>
                  <li>患者様の診療等に当たり、外部の医師等の意見・助言を求める場合</li>
                  <li>検体検査業務の委託その他の業務委託</li>
                  <li>ご家族等への病状説明</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#395b45] mb-2">その他の利用</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>医療機関としての適正な管理運営業務</li>
                  <li>医療サービスの向上を目的とした分析・統計資料の作成（個人を特定できない形式）</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. 個人情報の第三者提供 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              4. 個人情報の第三者提供
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当院は、以下のいずれかに該当する場合を除き、患者様の個人情報を第三者に提供いたしません。
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>患者様の同意がある場合</li>
              <li>法令に基づく場合</li>
              <li>人の生命、身体または財産の保護のために必要がある場合であって、本人の同意を得ることが困難である場合</li>
              <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合であって、本人の同意を得ることが困難である場合</li>
            </ul>
          </section>

          {/* 5. 個人情報の安全管理 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              5. 個人情報の安全管理
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当院は、個人情報の漏えい、滅失または毀損の防止その他の個人情報の安全管理のために、以下の措置を講じます。
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>個人情報保護管理責任者の設置</li>
              <li>職員に対する適切な監督</li>
              <li>個人情報への不正なアクセス、紛失、破壊、改ざん、漏えい等を防ぐための適切な対策</li>
              <li>システムのセキュリティ対策</li>
            </ul>
          </section>

          {/* 6. 個人情報の開示・訂正・利用停止等 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              6. 個人情報の開示・訂正・利用停止等
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              患者様は、当院が保有する自己の個人情報について、以下の権利を有します。
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>開示を求める権利</li>
              <li>訂正・追加または削除を求める権利</li>
              <li>利用の停止または消去を求める権利</li>
              <li>第三者への提供の停止を求める権利</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              これらの権利を行使される場合は、受付窓口までお申し出ください。ご本人確認の上、適切に対応いたします。
            </p>
          </section>

          {/* 7. Cookieの使用について */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              7. Cookieの使用について
            </h2>
            <p className="text-gray-700 leading-relaxed">
              当院のウェブサイトとHubDentの当院WEB予約画面では、日本からのアクセスに限り、Google Analytics 4の解析用Cookieを使用します。保存期間はブラウザのセッション終了までです。ブラウザの設定でCookieを拒否したり、保存したCookieを削除したりできます。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Microsoft Clarityは解析用Cookieを保存しない設定で使用します。Googleマップなどの外部サービスでは、提供者がCookie等を使用することがあります。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              流入元・媒体・キャンペーンなどを示すUTMパラメータを、開いているタブの一時保存領域（sessionStorage）に保存し、WEB予約システムのHubDentへ引き継ぐことがあります。第10項のGoogle広告連携が有効な場合は、広告のクリックを識別するIDも同様に取り扱います。引き継ぎに使用するのは取得から24時間以内の情報です。
            </p>
          </section>

          {/* 8. アクセス解析ツールについて */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              8. アクセス解析ツールについて
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Google Analytics 4でページの閲覧数、WEB予約ボタンが押された回数、予約が成立した件数を集計します。当院のウェブサイトではMicrosoft Clarityも使用します。閲覧したページ、参照元、端末・ブラウザ情報、クリックやスクロールなどの操作情報が各提供者へ送信されることがあります。解析イベントに氏名、電話番号、メールアドレス、予約番号、来院予定日時、症状、診療内容は含めません。
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Clarityのセッション再現では入力欄の内容がマスクされます。当院は管理画面でも厳格なマスキングを使用し、サイト改善に必要な集計と操作傾向の確認に限定します。
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>
                <a className="underline underline-offset-2" href="https://policies.google.com/privacy?hl=ja" target="_blank" rel="noopener noreferrer">
                  Google プライバシーポリシー
                </a>
              </li>
              <li>
                <a className="underline underline-offset-2" href="https://privacy.microsoft.com/ja-jp/privacystatement" target="_blank" rel="noopener noreferrer">
                  Microsoft プライバシーステートメント
                </a>
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              9. 外部コンテンツについて
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              当院の所在地を案内するため、Googleマップをページ内に表示します。ページを表示した際に、IPアドレス、端末・ブラウザ情報などがGoogleへ送信され、GoogleがCookie等を使用することがあります。
            </p>
            <a className="underline underline-offset-2" href="https://policies.google.com/privacy?hl=ja" target="_blank" rel="noopener noreferrer">
              Google プライバシーポリシー
            </a>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              10. 広告効果測定について
            </h2>
            <p className="text-gray-700 leading-relaxed">
              当院は広告別のWEB予約件数とキャンセル件数をHubDentで集計します。Meta Pixelは使用しません。Google Analytics 4の広告用ストレージ、広告シグナルおよび広告パーソナライズは無効にしています。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Google広告との連携が有効な場合、広告経由で成立した予約の効果を測定するため、Googleに広告クリックID（gclid、wbraid、gbraidのいずれか）、予約が成立した時刻、重複防止用に発行した識別子を送信します。キャンセル時には、対応可能な場合に識別子と取消の日時を使って計測を取り消します。HubDentでは、クリックIDを暗号化し、予約手続き中は最長24時間、予約成立時は取得から最長90日間の利用期限を設け、期限後に定期削除します。
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              広告の効果測定に氏名、電話番号、メールアドレス、来院予定日時、症状、診療内容は送信しません。医療に関する情報を使った広告配信対象の作成も行いません。Googleによる情報の取り扱いについては、
              <a className="underline underline-offset-2" href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer">Googleの説明</a>をご覧ください。
            </p>
          </section>

          {/* 11. SSL/TLSについて */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              11. SSL/TLSについて
            </h2>
            <p className="text-gray-700 leading-relaxed">
              当院のウェブサイトでは、個人情報を安全に送信するため、SSL/TLS暗号化通信を使用しています。
            </p>
          </section>

          {/* 12. プライバシーポリシーの変更 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              12. プライバシーポリシーの変更
            </h2>
            <p className="text-gray-700 leading-relaxed">
              当院は、法令の変更等に伴い、本プライバシーポリシーを変更することがあります。変更した場合は、当ウェブサイトに掲載してお知らせいたします。
            </p>
          </section>

          {/* 13. お問い合わせ窓口 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#2d4835] mb-4 pb-2 border-b-2 border-[#395b45]">
              13. お問い合わせ窓口
            </h2>
            <div className="bg-[#FAFAFA] p-6 rounded-lg border border-[#395b45]/20">
              <p className="text-gray-700 mb-4">
                個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。
              </p>
              <div className="space-y-2 text-gray-700">
                <p className="font-semibold text-[#2d4835]">{clinic.name}</p>
                <p>個人情報保護管理責任者: 院長 {clinic.director}</p>
                <p>住所: 〒{clinic.postalCode} {address} {clinic.building}</p>
                <p>電話: {clinic.phone}（代表）</p>
                <p>診療時間: {hoursText}</p>
              </div>
            </div>
          </section>

          {/* 施行日 */}
          <section className="mt-12 text-right">
            <p className="text-gray-600">
              制定日: 2024年1月1日<br />
              最終更新日　2026年12月15日
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

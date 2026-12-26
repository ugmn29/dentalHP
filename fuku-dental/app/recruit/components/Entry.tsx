import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { trackRecruitLineClick } from '@/lib/analytics';
import { clinic } from '@/data/clinic';
import { dh } from '../hygienist';
import s from '../hiring.module.css';
import { useState } from 'react';

const LINE_URL = 'https://lin.ee/7d04P9x';

export default function Entry() {
  const [role, setRole] = useState<'歯科衛生士' | '歯科助手・受付'>('歯科衛生士');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [employment, setEmployment] = useState('正社員');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    const subject = encodeURIComponent(`【応募】${role}（${employment}）- ${name}`);
    const body = encodeURIComponent(
      `■ 希望職種：${role}\n■ 雇用形態：${employment}\n■ お名前：${name}\n■ メール：${email}\n■ 電話：${phone}\n\n■ メッセージ：\n${message}`,
    );
    window.location.href = `mailto:recruit@fshika.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="entry" className="section entry" data-screen-label="Entry">
        <div className="entry-done">
          <div className="entry-done-mark">✓</div>
          <h2 className="section-title">ご応募、ありがとうございます。</h2>
          <p>
            メーラーが起動します。送信のうえ、2〜3営業日以内に院長より直接ご連絡いたします。
            <br />
            ご縁がありますように。
          </p>
          <button className="btn-ghost" onClick={() => setSubmitted(false)}>
            戻る
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="entry" className={s.contact}>
      <div className={s.narrow}>
        <h2 className={s.title}>まずは、見学に来ませんか。</h2>
        <p>
          <span>「週休3日のシフトを知りたい」</span>
          <span>「診療室を見てみたい」</span>
          <br />
          気になることから、お気軽にどうぞ。
        </p>
        <a
          href={LINE_URL}
          className={s.button}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackRecruitLineClick}
          onAuxClick={(event) => {
            if (event.button === 1) trackRecruitLineClick();
          }}
        >
          LINEで見学・応募を相談する <ArrowRight aria-hidden />
        </a>
        <small>
          {clinic.name}
          <br />
          {dh.closed}休診
        </small>
        <button
          type="button"
          aria-expanded={showForm}
          className={s.email}
          onClick={() => setShowForm((v) => !v)}
        >
          {showForm ? 'フォームを閉じる' : 'メールでの応募はこちら'}
        </button>
        {showForm && (
          <form className="entry-form entry-form-wide" onSubmit={submit}>
            <div className="form-row">
              <label>希望職種</label>
              <div className="chip-group">
                {(['歯科衛生士', '歯科助手・受付'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`chip ${role === r ? 'active' : ''}`}
                    onClick={() => setRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-row">
              <label>雇用形態</label>
              <div className="chip-group">
                {['正社員', '時短正社員', 'パート'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`chip ${employment === r ? 'active' : ''}`}
                    onClick={() => setEmployment(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-row">
              <label htmlFor="name">
                お名前 <em>*</em>
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="山田 花子"
              />
            </div>
            <div className="form-row form-row-2">
              <div>
                <label htmlFor="email">
                  メール <em>*</em>
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="phone">電話</label>
                <input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="090-0000-0000"
                />
              </div>
            </div>
            <div className="form-row">
              <label htmlFor="msg">メッセージ</label>
              <textarea
                id="msg"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="志望動機、気になること、何でも。"
              />
            </div>
            <label className="form-check">
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>
                当院の<a href="#philosophy">理念・バリュー</a>を読み、共感したうえで応募します。
              </span>
            </label>
            <button
              type="submit"
              className="btn-primary btn-submit"
              disabled={!agreed || !name || !email}
            >
              メールアプリで応募内容を確認する
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
            <p className="form-note">
              送信いただいた情報は採用選考のみに使用し、選考終了後は適切に廃棄します。
              <Link href="/recruit/privacy">個人情報保護方針</Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

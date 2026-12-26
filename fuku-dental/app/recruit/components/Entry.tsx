'use client';

import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackRecruitLineClick, trackRecruitReceipt } from '@/lib/analytics';
import { clinic } from '@/data/clinic';
import { dh } from '../hygienist';
import s from '../hiring.module.css';
import f from './Entry.module.css';

const roles = { dh: '歯科衛生士', assistant: '歯科助手・受付' };
const blank = { name: '', email: '', message: '', website: '' };

export default function Entry({ hygienistOnly = false }: { hygienistOnly?: boolean }) {
  const [intent, setIntent] = useState<'visit' | 'apply'>('visit');
  const [job, setJob] = useState<keyof typeof roles>('dh');
  const [data, setData] = useState(blank);
  const [consent, setConsent] = useState(false);
  const [step, setStep] = useState<'edit' | 'confirm' | 'done'>('edit');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  const requestId = useRef('');
  const visit = intent === 'visit';
  const topic = visit ? '見学の希望日・ご質問' : '入職希望時期・ご質問';
  const submitLabel = visit ? '見学を申し込む' : '応募する';

  function jump() {
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }

  function change(next: typeof step) {
    setStep(next);
    setError('');
    jump();
  }

  function review(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = data.name.trim();
    const email = data.email.trim();
    if (!name || !/^[a-z0-9_+.%'-]{1,64}@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)) {
      setError('お名前とメールアドレスをご確認ください。');
      return;
    }
    if (!consent || data.website) return;
    setData({ ...data, name, email, message: data.message.trim() });
    change('confirm');
  }

  async function send() {
    if (sending.current || step !== 'confirm' || !consent) return;
    sending.current = true;
    setPending(true);
    setError('');
    try {
      // A retry of the same review reuses its ID, including after a network timeout.
      const id = requestId.current ||= crypto.randomUUID();
      const response = await fetch('/api/recruit', {
        method: 'POST', credentials: 'omit', cache: 'no-store', redirect: 'error',
        referrerPolicy: 'origin', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id, intent, job, consent }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.status === 429) {
        setError('ただいま受付が混み合っています。少し時間をおくか、LINEからご連絡ください。');
        return;
      }
      if (response.status === 400) {
        setError('入力内容を確認し、お名前とメールアドレスを修正してください。');
        return;
      }
      if (!response.ok) throw new Error();
      const receipt = await response.json();
      if (receipt?.accepted !== true || receipt.id !== id ||
          receipt.intent !== intent || receipt.job !== job) throw new Error();
      setData(blank);
      setConsent(false);
      change('done');
      trackRecruitReceipt(receipt, id);
    } catch {
      setError('受付を確認できませんでした。少し時間をおいてもう一度お試しいただくか、上のLINEからお問い合わせください。');
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <section id="entry" className={s.contact}>
      <div className={f.layout}>
        <div className={f.intro}>
          <h2 className={s.title}>見学だけでも、<br />お待ちしています。</h2>
          <p><span>「週休3日のシフトを知りたい」</span><br /><span>「小児矯正の現場を見てみたい」</span></p>
          <p>気になることから、お気軽にどうぞ。</p>
          <a href="https://lin.ee/7d04P9x" className={s.button} target="_blank" rel="noopener noreferrer"
            onClick={trackRecruitLineClick}
            onAuxClick={(event) => { if (event.button === 1) trackRecruitLineClick(); }}>
            LINEで見学・応募を相談する <ArrowRight aria-hidden />
          </a>
          {step !== 'done' && <button type="button" className={f.skip} onClick={jump}>
            フォームで見学・応募を申し込む
          </button>}
          <small>{clinic.name}<br />{dh.closed}休診</small>
        </div>
        <div className={f.panel} data-clarity-mask="true" data-clarity-exclude="true">
          {step === 'done' && <CheckCircle2 className={f.tick} aria-hidden />}
          <h3 ref={heading} tabIndex={-1} className={f.heading}>
            {step === 'edit' ? '見学・応募フォーム' : step === 'confirm' ? 'お申し込み内容の確認'
              : visit ? '見学のお申し込みを受け付けました' : 'ご応募を受け付けました'}
          </h3>
          {step === 'done' ? (
            <p role="status">{visit ? '見学の日程について' : '今後の選考について'}、2〜3営業日以内に院長からメールでご連絡します。返信が届かない場合は、迷惑メールフォルダをご確認のうえ、LINEでお知らせください。</p>
          ) : step === 'edit' ? (
            <form method="post" action="/api/recruit" onSubmit={review}
              onChange={() => { requestId.current = ''; setError(''); }}>
              <p>LINEの登録やメールアプリは不要です。<br />2〜3営業日以内に院長からメールでご連絡します。</p>
              <fieldset>
                <legend>ご希望の内容</legend>
                <div className={f.options}>
                  <label><input type="radio" name="intent" checked={visit} onChange={() => setIntent('visit')} />見学したい</label>
                  <label><input type="radio" name="intent" checked={!visit} onChange={() => setIntent('apply')} />応募したい</label>
                </div>
                <p aria-live="polite">{visit ? '見学のみのお申し込みで、選考は始まりません。' : '応募受付後に、選考の流れをご案内します。'}</p>
              </fieldset>
              {hygienistOnly ? <p>希望職種　<strong>{roles.dh}</strong></p> : (
                <label className={f.field}>希望職種
                  <select value={job} onChange={e => setJob(e.target.value === 'dh' ? 'dh' : 'assistant')}>
                    <option value="dh">{roles.dh}</option><option value="assistant">{roles.assistant}</option>
                  </select>
                </label>
              )}
              <label className={f.field}>お名前
                <input required autoComplete="name" maxLength={80} placeholder="山田 花子"
                  value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
              </label>
              <label className={f.field}>返信先メールアドレス
                <input type="email" required autoComplete="email" autoCapitalize="none" maxLength={254} placeholder="hanako@example.com"
                  value={data.email} onChange={e => setData({ ...data, email: e.target.value })} />
              </label>
              <label className={f.field}>{topic} <span>任意</span>
                <textarea rows={3} maxLength={800} value={data.message}
                  onChange={e => setData({ ...data, message: e.target.value })}
                  placeholder={visit ? '例　水曜か金曜の午後を希望します。' : '例　4月からの勤務を希望します。'} />
              </label>
              <label className={f.trap} aria-hidden="true">Website
                <input tabIndex={-1} autoComplete="off" name="website" value={data.website}
                  onChange={e => setData({ ...data, website: e.target.value })} />
              </label>
              <label className={f.agree}><input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} />
                <span><a href="/recruit/privacy" rel="noopener noreferrer" target="_blank">個人情報の取り扱い</a>を確認し、同意します。</span>
              </label>
              {error && <p role="alert">{error}</p>}
              <button type="submit" className={f.primary}>入力内容を確認する <ArrowRight aria-hidden /></button>
            </form>
          ) : (
            <div aria-busy={pending}>
              <dl>
                <dt>ご希望の内容</dt><dd>{visit ? '見学希望' : '正式応募'}</dd>
                <dt>希望職種</dt><dd>{roles[job]}</dd>
                <dt>お名前</dt><dd>{data.name}</dd>
                <dt>返信先メールアドレス</dt><dd>{data.email}</dd>
                <dt>{topic}</dt><dd>{data.message || '記入なし'}</dd>
              </dl>
              {error && <p role="alert">{error}</p>}
              <button className={f.primary} type="button" disabled={pending} onClick={send}>
                {pending ? '送信中…' : submitLabel}<ArrowRight aria-hidden />
              </button>
              <button className={f.edit} type="button" disabled={pending} onClick={() => change('edit')}>入力内容を修正する</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

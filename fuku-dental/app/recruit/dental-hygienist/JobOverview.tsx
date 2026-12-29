'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowDown, ArrowRight, ArrowDownRight, BookOpenText, CalendarDays, ChevronLeft,
  ChevronRight, MapPin, MessageCircle, Stethoscope, TrainFront,
} from 'lucide-react';
import mark from '../../icon.png';
import { team } from '../guide/catalog';
import { dh, dhPlans } from '../hygienist';
import Requirements from '../components/Requirements';
import d from './job.module.css';

const rooms = [
  { ...team, title: '豊洲院のスタッフ' },
  { src: '/images/pages/homepage/hero-square/豊洲-歯科-ヒーロー-受付モニター-正方形.webp', alt: 'モニターを備えた受付カウンター', title: '受付・待合室' },
  { src: '/images/pages/homepage/hero-square/豊洲-歯科-ヒーロー-診療室廊下-正方形.webp', alt: '個室の診療室が並ぶ院内の通路', title: '診療室へ続く廊下' },
  { src: '/images/pages/homepage/豊洲-歯科-天井テレビ付き診療室-正方形.webp', alt: '診療台と天井のモニター', title: '個室の診療室' },
];

function ClinicGallery() {
  const [current, setCurrent] = useState(0);
  const move = (delta: number) => setCurrent(i => (i + delta + rooms.length) % rooms.length);
  return (
    <figure className={d.gallery} aria-label="豊洲院の写真">
      <div className={d.window}>
        {rooms.map(({ src, alt }, i) => (
          <Image key={src} src={src} alt={alt} fill preload={i === 0}
            aria-hidden={current !== i} className={current === i ? d.visible : undefined} />
        ))}
        <figcaption className={d.controls}>
          <span aria-live="polite" aria-atomic="true">
            <b>0{current + 1} <i>/</i> 0{rooms.length}</b>{rooms[current].title}
          </span>
          <button type="button" aria-label="前の写真" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
          <button type="button" aria-label="次の写真" onClick={() => move(1)}><ChevronRight aria-hidden /></button>
        </figcaption>
      </div>
    </figure>
  );
}

const links = [
  { href: '#work', title: '仕事内容', icon: Stethoscope },
  { href: '#requirements', title: '給与・休日', icon: CalendarDays },
  { href: '#guides', title: '求人ガイド', icon: BookOpenText },
  { href: '#access', title: 'アクセス', icon: MapPin },
];

function QuickNav() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const intro = document.getElementById('intro');
    const entry = document.getElementById('entry');
    if (!intro || !entry) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setShow(intro.getBoundingClientRect().bottom <= 0 && entry.getBoundingClientRect().top > window.innerHeight - 96);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <nav className={d.dock} aria-label="募集ページ内の移動" hidden={!show}>
      {links.filter(item => item.href !== '#guides').map(({ href, title, icon: Icon }) => (
        <a key={href} href={href}><Icon aria-hidden />{title}</a>
      ))}
      <a href="#entry"><MessageCircle aria-hidden />見学・応募</a>
    </nav>
  );
}

export default function JobOverview({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);
  return (
    <>
      <div className={d.top}>
        <header className={d.head}>
          <Link className={d.brand} href="/">
            <Image src={mark} width={48} height={48} alt="" />
            <span>Fデンタルオフィス<small>豊洲プライムスクエア院</small></span>
          </Link>
          <nav aria-label="歯科衛生士の採用情報">
            {links.map(({ href, title }) => <a key={href} href={href}>{title}</a>)}
          </nav>
          <a className={d.cta} href="#entry">見学・応募<ArrowRight aria-hidden /></a>
        </header>
        <section className={d.hero} id="intro">
          <div className={d.pitch}>
            <h1>
              <span className={d.role}>歯科衛生士募集 <span>正職員 {dh.openings}名</span></span>
              <span className={d.headline}>一人ひとりに、</span>
              <span className={d.time}><b>{dh.maintenance.slice(0, -1)}</b>分。</span>
            </h1>
            <p>メンテナンスは担当制で、1日約{dh.visits}人。<br />豊洲で、矯正・審美や小児のMFTも学べます。</p>
            <div className={d.actions}>
              <a className={d.cta} href="#entry">見学を相談する<ArrowRight aria-hidden /></a>
              <a className={d.secondary} href="#requirements">募集要項を見る<ArrowDown aria-hidden /></a>
            </div>
          </div>
          <ClinicGallery />
        </section>
        <div className={d.facts}>
          {dhPlans.map(({ daysOff, monthly }, i) => (
            <a href="#requirements" key={daysOff} onClick={() => setIndex(i)}
              aria-label={`週休${daysOff}日、月給${monthly / 10000}万円からの内訳を見る`}>
              <span>週休{daysOff}日・月給<ArrowDownRight aria-hidden /></span>
              <strong><b>{monthly / 10000}</b>万円〜</strong>
            </a>
          ))}
          <div>
            <span><CalendarDays aria-hidden />休診日</span>
            <strong>火曜・祝日</strong>
          </div>
          <a href="#access">
            <span><TrainFront aria-hidden />豊洲駅 6a出口<ArrowDownRight aria-hidden /></span>
            <strong>徒歩 <b>2</b> 分</strong>
          </a>
        </div>
        <p className={d.paynote}>どちらも歩合給あり。月給には固定残業代{dh.overtimeHours}時間分を含み、超過分は別途支給します。</p>
      </div>
      {children}
      <div className={d.terms}>
        <Requirements hygienistOnly selection={{ index, onSelect: setIndex }} />
      </div>
      <QuickNav />
    </>
  );
}

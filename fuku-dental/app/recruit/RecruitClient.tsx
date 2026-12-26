'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { dh } from './hygienist';
import icon from '../icon.png';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import GrowthPath from './components/GrowthPath';
import DayInLife from './components/DayInLife';
import Numbers from './components/Numbers';
import Philosophy from './components/Philosophy';
import Message from './components/Message';
import Requirements from './components/Requirements';
import Career from './components/Career';
import Honest from './components/Honest';
import FAQ from './components/FAQ';
import Entry from './components/Entry';
import { guidePath, jobPath } from './guide/catalog';
import g from './guide/editorial.module.css';
import s from './hiring.module.css';

export default function RecruitClient() {
  return (
    <div className="recruit-page">
      <div className={s.stage}>
        <header className={s.nav}>
          <Link href="/" className={s.word}>
            <Image src={icon} width={45} height={45} alt="" />
            <span>
              Fデンタルオフィス<small>豊洲プライムスクエア院</small>
            </span>
          </Link>
          <nav aria-label="採用情報">
            <a href="#job">衛生士の仕事</a>
            <a href="#requirements">募集要項</a>
            <a href="#faq">よくある質問</a>
            <a className={s.button} href="#entry">
              見学・応募 <ArrowRight aria-hidden />
            </a>
          </nav>
        </header>
        <main>
          <Hero />
          <nav aria-label="歯科衛生士の求人" className={g.hub}>
            <Link href={jobPath}>歯科衛生士の採用ページ <ArrowRight aria-hidden /></Link>
            <Link href={guidePath}>歯科衛生士の求人ガイド <ArrowRight aria-hidden /></Link>
          </nav>
          <section id="job" className={s.job}>
            <Image
              src="/images/pages/facilities/private-treatment-room.webp"
              width={600}
              height={520}
              alt="院内の個室診療室"
            />
            <div>
              <div className={s.label}>Dental hygienist</div>
              <h2 className={s.title}>
                「前より磨きやすくなった」
                <br />
                その変化を、一緒に喜べる。
              </h2>
              <p>
                前回、歯ブラシが届きにくかったところはどうですか。担当の患者さんだからこそ、前の診療の続きからお話を始められます。
              </p>
              <p>
                ホワイトニングや自費メンテナンスのご相談も多く、目指す白さや、その後のケアを一緒に考えます。小児矯正では、歯みがきやお口のトレーニングを通じて、お子さんの成長を見守ります。
              </p>
            </div>
          </section>
          <Requirements />
          <div className={s.more}>
            <details>
              <summary>歯科衛生士の1日を見る</summary>
              <DayInLife />
            </details>
            <details>
              <summary>研修・評価制度とキャリア</summary>
              <WhyUs />
              <GrowthPath />
              <Numbers />
              <Career />
            </details>
            <details>
              <summary>医院の理念と院長メッセージ</summary>
              <Philosophy />
              <Message />
              <Honest />
            </details>
          </div>
          <FAQ />
          <Entry />
        </main>
      </div>
      <Footer closed={dh.closed} />
    </div>
  );
}

import { clinic } from '@/data/clinic';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './doctor-introduction.module.css';

const careerItems = [
  '大阪大学歯学部 卒業',
  '医療法人同仁会ワタナベ歯科医院にて研修医指導医・診療主任を歴任',
  '駒沢公園通り西垣歯科・矯正歯科 副院長',
];

export default function DoctorIntroduction({
  sectionId = 'non-extraction-doctor',
  consultationMessage = '健康な歯を残すために、ワイヤーやマウスピースなどの方法を検討し、ご自身やお子さまにどのような選択肢があるのかを、検査結果をもとにご説明します。抜歯を決める前に、気になっていることをお聞かせください。',
}: {
  sectionId?: string;
  consultationMessage?: string;
}) {
  const headingId = `${sectionId}-title`;

  return (
    <section id={sectionId} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}><span aria-hidden="true" />FROM THE DIRECTOR</p>
          <h2 id={headingId}>歯を残すために、<br />できることを丁寧に考える。</h2>
        </div>

        <figure className={styles.profile}>
          <div className={styles.imageFrame}>
            <Image
              className={styles.portrait}
              src="/images/pages/homepage/豊洲-歯科-院長-福永真大.webp"
              alt="Fデンタルオフィス 院長・歯科医師 福永真大"
              width={1363}
              height={1800}
              sizes="(max-width: 767px) 112px, (max-width: 1023px) 210px, 230px"
            />
          </div>
          <figcaption className={styles.identity}>
            <p className={styles.role}>院長・歯科医師</p>
            <p className={styles.name}>{clinic.director}</p>
            <p className={styles.nameEnglish}>Masahiro Fukunaga</p>
          </figcaption>
        </figure>

        <div className={styles.copy}>
          <div className={styles.message}>
            <p>父は30年近く、小児矯正に携わってきた歯科医師です。その背中から、症状の奥にある根本原因に向き合うことの大切さを学びました。</p>
            <p>父から受け継いだ口腔育成への想いを大切に、歯並びだけでなく、歯列全体の形や奥歯の位置、噛み合わせ、歯を支える骨や歯ぐきの状態まで丁寧に確認します。</p>
            <p>{consultationMessage}</p>
          </div>
          <div className={styles.career}>
            <h3>主な経歴</h3>
            <ul>{careerItems.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <Link className={styles.profileLink} href="/doctor" target="_top">院長の経歴・診療への想いを見る <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

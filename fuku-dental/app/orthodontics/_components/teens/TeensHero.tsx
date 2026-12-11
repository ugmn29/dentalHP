import { ArrowDown, ArrowRight } from 'lucide-react';
import styles from './hero.module.css';

export function TeensHero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="teen-page-title">
        <div className={styles.copy}>
          <p className={styles.audience}><span aria-hidden="true" />中学生・高校生の矯正歯科</p>
          <h1 id="teen-page-title" className={styles.title}>
            <span>健康な永久歯は、</span>
            <strong>抜かない。</strong>
          </h1>
          <p className={styles.statement}>今ある歯を、これからの笑顔へ。</p>
          <p className={styles.description}>歯並びと、舌・唇・頬の働き。<br />成長期の今、その両方を一緒に考えます。</p>
          <div className={styles.actions}>
            <a href="#teen-consultation" className={styles.primary}>矯正相談のご案内 <ArrowRight size={19} strokeWidth={1.5} aria-hidden="true" /></a>
            <a href="#our-policy" className={styles.secondary}>当院の治療方針 <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <p className={styles.policyNote}>歯を並べるために健康な永久歯を抜かない、当院の中高生への治療方針です。治療の適応は精密検査で判断します。</p>
        </div>
      </section>
      <a href="#growth" className={styles.timing}>
        <span className={styles.timingLabel}>中高生の今、できること。</span>
        <span className={styles.timingText}>成長を治療に生かせる時間には、限りがあります。</span>
        <span className={styles.timingArrow}><ArrowDown size={18} strokeWidth={1.5} aria-hidden="true" /></span>
      </a>
    </>
  );
}

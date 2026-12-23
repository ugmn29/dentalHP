import { dh } from '../hygienist';

export default function Numbers() {
  const items = [
    { n: String(dh.overtimeHoursActual), unit: '時間程度', label: '月の総残業時間', sub: '歯科衛生士の場合' },
    { n: String(dh.visits), unit: '人程度／日', label: 'メンテナンスの担当人数', sub: 'お一人あたり' + dh.maintenance },
    { n: '6', unit: 'ヶ月', label: '評価サイクル', sub: '○△×の明確な基準' },
    { n: String(dh.minimumAnnualDaysOff), unit: '日以上', label: '年間休日', sub: '歯科衛生士の場合' },
    { n: '100,000', unit: '円', label: '出産／復職祝い金', sub: '各100,000円' },
  ];
  return (
    <section className="numbers" data-screen-label="Numbers">
      <div className="numbers-inner">
        <div className="numbers-head">
          <div className="eyebrow">Working at F Dental</div>
          <h2 className="numbers-title">
            数字で見る<em>働き方</em>
          </h2>
        </div>
        <div className="numbers-grid">
          {items.map((it, i) => (
            <div key={i} className="number-cell">
              <div className="number-label">{String(i+1).padStart(2,'0')} / {it.label}</div>
              <div className="number-big">
                <span className="number-n">{it.n}</span>
                <span className="number-u">{it.unit}</span>
              </div>
              <div className="number-sub">{it.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

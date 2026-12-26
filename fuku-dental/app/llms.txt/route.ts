import { guides, guideHref, guidePath, guideTitle, jobPath } from '../recruit/guide/catalog';
import { clinic, address, hoursText } from '@/data/clinic';
import { treatmentGuides } from '@/data/treatment-guides';

export const dynamic = 'force-static';

const sections = {
  '子どもの歯並び・口育': [
    '/kidsortho', '/kidsortho/timing', '/kidsortho/early-treatment', '/kidsortho/appliances',
    '/kidsortho/appliances/preortho', '/kidsortho/appliances/expander', '/kidsortho/cost',
    '/kidsortho/mft-training', '/oral-education', '/oral-education/mouth-breathing',
  ],
  '矯正・インプラント・審美歯科': [
    '/orthodontics', '/mouthpiece', '/orthodontics/non-extraction', '/implant', '/implant/cost',
    '/implant/qa', '/ceramic', '/whitening',
  ],
  '一般歯科・予防・口腔外科': [
    '/cavity', '/root-canal', '/periodontal', '/preventive', '/concerns/oral-surgery', '/concerns/trauma',
  ],
};

function link(path: string, label: string, description: string) {
  return '- [' + label + '](' + clinic.url + path + '): ' + description;
}

export function GET() {
  const lines = [
    '# ' + clinic.name, '',
    '> ' + address + ' ' + clinic.building + '。豊洲駅6a出口から徒歩2分の歯科医院です。', '',
    '院長 ' + clinic.director + '。電話 ' + clinic.phone + '。',
    '診療時間 ' + hoursText + '。祝日・臨時休診は変更の場合があります。', '',
    '## 医院情報', '',
    link('/', '公式サイト', '診療科目と予約のご案内'),
    link('/access', 'アクセス・診療時間', '地図、駅からの経路、診療時間'),
    link('/doctor', '院長紹介', '経歴と診療方針'),
    link('/price', '料金表', '自由診療の費用と条件'),
  ];
  for (const [title, paths] of Object.entries(sections)) {
    lines.push('', '## ' + title, '');
    for (const path of paths) {
      const guide = treatmentGuides[path];
      lines.push(link(path, guide.title, guide.question));
    }
  }
  lines.push('', '## 採用情報', '',
    link('/recruit', '採用トップ', '募集職種と医院の紹介'),
    link(jobPath, '歯科衛生士の求人', '豊洲院の正職員の募集要項、仕事内容、見学・応募窓口'),
    link(guidePath, guideTitle, '医院見学と働き方の記事一覧'),
    ...guides.map(g => link(guideHref(g.slug), g.heading.join(''), g.summary)),
  );
  lines.push('', '## Optional', '', link('/facilities', '院内設備', '診療環境と検査機器'), link('/blog', 'ブログ', '医院からのお知らせと解説'), '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

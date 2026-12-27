export const jobPath = '/recruit/dental-hygienist';
export const guidePath = '/recruit/guide';
export const guideTitle = '歯科衛生士の求人ガイド';
export const team = { src: '/images/recruit/team-1440.webp', alt: '待合室に集まった豊洲院のスタッフと院長' };
export const room = {
  src: '/images/pages/facilities/private-treatment-room.webp', alt: '豊洲院の個室診療室',
};

export const guides = [
  {
    slug: 'choosing-a-clinic',
    category: '医院見学',
    heading: ['歯科衛生士の求人で', '見るべき4つのポイント'],
    summary: '月給の内訳、休日、担当制、学べる仕事。見学でそのまま使える質問をまとめました。',
    photo: room,
    related: ['two-or-three-days-off', 'learning-mft'],
  },
  {
    slug: 'two-or-three-days-off',
    category: '給与と休日',
    heading: ['歯科衛生士の', '週休3日と週休2日、', '給与と働き方の違い'],
    summary: '週に1日多く休むと、収入はどれだけ変わる？ 豊洲院の月給とシフトを並べて比べます。',
    photo: { src: '/images/pages/homepage/豊洲-歯科-伝わる-治療説明.webp', alt: '診療台のそばにある説明用のモニター' },
    related: ['toyosu-commute', 'choosing-a-clinic'],
  },
  {
    slug: 'orthodontic-hygienist',
    category: '矯正歯科',
    heading: ['矯正歯科で働く', '歯科衛生士の仕事内容とは？'],
    summary: '装置をつけたあとの歯みがきから、次の通院での確認まで。患者さんとのやりとりを追ってみましょう。',
    photo: { src: '/images/pages/orthodontics/non-extraction/guide-aligner.webp', alt: 'ケースに入った矯正用マウスピース' },
    related: ['learning-mft', 'choosing-a-clinic'],
  },
  {
    slug: 'learning-mft',
    category: '小児矯正',
    heading: ['歯科衛生士がMFTを', '学べる医院の選び方'],
    summary: 'お子さんの観察、保護者への説明、次回の振り返り。誰とどこまで経験できるかを見極めるヒントです。',
    photo: { src: '/images/pages/oral-education/子供がトレーニング中で衛生士が見守る場面.jpg', alt: '鏡を持つお子さんと練習を見守る歯科衛生士、保護者のイラスト' },
    related: ['orthodontic-hygienist', 'choosing-a-clinic'],
  },
  {
    slug: 'toyosu-commute',
    category: 'アクセス',
    heading: ['豊洲で歯科衛生士として', '働くメリットと通勤事情'],
    summary: '銀座・東京駅・千葉方面から豊洲までの乗り換えと、平日・土日それぞれの出勤時刻から逆算する通い方。',
    photo: { src: '/images/building.avif', alt: '医院のある豊洲プライムスクエアの外観' },
    related: ['two-or-three-days-off', 'choosing-a-clinic'],
  },
] as const;

export type Guide = (typeof guides)[number];
export const guideHref = (slug: Guide['slug']) => guidePath + '/' + slug;

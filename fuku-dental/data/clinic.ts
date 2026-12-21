export const clinic = {
  url: 'https://fshika.com',
  name: 'Fデンタルオフィス 豊洲プライムスクエア院',
  director: '福永 真大',
  directorEnglish: 'Masahiro Fukunaga',
  postalCode: '135-0061',
  region: '東京都',
  city: '江東区',
  street: '豊洲5-6-36',
  building: '豊洲プライムスクエア1階',
  phone: '03-6204-2876',
  instagram: 'https://www.instagram.com/f.dentaloffice.toyosu',
} as const;

export const address = clinic.region + clinic.city + clinic.street;
export const tel = 'tel:' + clinic.phone;

export const hours = [
  { days: ['Monday', 'Wednesday', 'Thursday', 'Friday'], label: '月・水・木・金', sessions: [['10:00', '13:00'], ['14:00', '19:00']] },
  { days: ['Saturday', 'Sunday'], label: '土・日', sessions: [['09:00', '12:00'], ['13:00', '17:00']] },
] as const;
export const closedDay = '火曜日';
export const sessionText = (day: typeof hours[number]) =>
  day.sessions.map(([start, end]) => start.replace(/^0/, '') + '–' + end).join(' / ');
export const formatHours = (closed: string) => hours.map(day => day.label + ' ' + sessionText(day)).join('、') + '（' + closed + '休診）';
export const hoursText = formatHours(closedDay);
export const openingHoursSpecification = hours.flatMap(({ days, sessions }) =>
  sessions.map(([opens, closes]) => ({
    '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes,
  })),
);

export const careerItems = [
  '大阪大学歯学部 卒業',
  '医療法人同仁会ワタナベ歯科医院にて研修医指導医・診療主任を歴任',
  '駒沢公園通り西垣歯科・矯正歯科 副院長',
  '小児歯科部門の立ち上げ',
  clinic.name + ' 開業',
  '咬合育成研究会監修 生活習慣改善アプリの開発',
] as const;

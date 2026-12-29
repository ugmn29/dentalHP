import { guides, guideHref, guidePath, jobPath } from './recruit/guide/catalog';
import { clinic } from '@/data/clinic';
import { MetadataRoute } from 'next';
import { getArticles } from '@/lib/microcms';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = clinic.url;

  const pages = [
    // トップページ
    { url: '', priority: 1.0, changeFrequency: 'daily' as const },

    // 静的ページ
    { url: '/case-studies', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/doctor', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/access', priority: 0.7, changeFrequency: 'monthly' as const },

    // インプラント（トピッククラスター）
    { url: '/implant', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/implant/flow', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/implant/comparison', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/implant/cost', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/implant/safety', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/implant/qa', priority: 0.7, changeFrequency: 'monthly' as const },

    // 矯正歯科（トピッククラスター）
    { url: '/orthodontics', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/orthodontics/types', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/orthodontics/duration', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/orthodontics/adult', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/orthodontics/non-extraction', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/orthodontics/teens', priority: 0.8, changeFrequency: 'monthly' as const },

    // 根管治療（トピッククラスター）
    { url: '/root-canal', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/root-canal/types', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/root-canal/pain', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/root-canal/duration', priority: 0.8, changeFrequency: 'monthly' as const },

    // 歯周病治療（トピッククラスター）
    { url: '/periodontal', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/periodontal/stages', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/periodontal/treatment-methods', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/periodontal/prevention', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/periodontal/cost', priority: 0.8, changeFrequency: 'monthly' as const },

    // ホワイトニング
    { url: '/whitening', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/whitening/types', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/whitening/cost', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/whitening/safety', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/whitening/comparison', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/whitening/duration', priority: 0.7, changeFrequency: 'monthly' as const },

    // セラミック治療
    { url: '/ceramic', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/ceramic/types', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/ceramic/cost', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/ceramic/vs-metal', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/ceramic/longevity', priority: 0.7, changeFrequency: 'monthly' as const },

    // こども矯正（トピッククラスター）
    { url: '/kidsortho', priority: 0.9, changeFrequency: 'weekly' as const },
    { url: '/kidsortho/types', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/overbite', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/underbite', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/crowding', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/openbite', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/deepbite', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/crossbite', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/types/spacing', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/timing', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/duration', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/cost', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/efline', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/preortho', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/myobrace', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/early-treatment', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/expander', priority: 0.7, changeFrequency: 'monthly' as const },

    // むし歯治療
    { url: '/cavity', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/cavity/cost', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/cavity/pain', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/cavity/treatment-methods', priority: 0.7, changeFrequency: 'monthly' as const },

    // 予防歯科
    { url: '/preventive', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/preventive/checkup', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/preventive/cleaning', priority: 0.7, changeFrequency: 'monthly' as const },

    // マウスピース矯正
    { url: '/mouthpiece', priority: 0.8, changeFrequency: 'weekly' as const },

    // 0歳からのこども歯科・予防
    { url: '/oral-education', priority: 0.8, changeFrequency: 'weekly' as const },
    { url: '/oral-education/bad-alignment', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/oral-education/mouth-breathing', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/oral-education/open-mouth', priority: 0.6, changeFrequency: 'monthly' as const },

    // インプラント追加ページ
    { url: '/implant/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/bone-augmentation', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/immediate-placement', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/iv-sedation', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/maintenance', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/merit-demerit', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/number-position', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/implant/overdenture', priority: 0.7, changeFrequency: 'monthly' as const },

    // こども矯正追加ページ
    { url: '/kidsortho/appliances/chin-cap', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/functional', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/appliances/functional-mouthpiece', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/avoid-regret', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/food-education', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/gum-training', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/mft-training', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/mouth-breathing-risks', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/pain-management', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/posture-improvement', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/sports-and-music', priority: 0.6, changeFrequency: 'monthly' as const },
    { url: '/kidsortho/underbite-natural-cure', priority: 0.6, changeFrequency: 'monthly' as const },

    // 外科・口腔外科
    { url: '/surgery/wisdom-tooth', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/surgery/tmj', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/wisdom', priority: 0.7, changeFrequency: 'weekly' as const },

    // 口腔外科・お悩み
    { url: '/concerns/oral-surgery', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/concerns/trauma', priority: 0.7, changeFrequency: 'weekly' as const },

    // 口臭・その他
    { url: '/general/bad-breath', priority: 0.7, changeFrequency: 'weekly' as const },

    // 院内・施設
    { url: '/facilities', priority: 0.7, changeFrequency: 'monthly' as const },

    // 案内ページ
    { url: '/price', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/privacy', priority: 0.4, changeFrequency: 'yearly' as const },

    // 採用情報
    { url: '/recruit', priority: 0.8, changeFrequency: 'monthly' as const },
    { url: jobPath, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: guidePath, priority: 0.7, changeFrequency: 'monthly' as const },
    ...guides.map(({ slug }) => ({ url: guideHref(slug), priority: 0.6, changeFrequency: 'monthly' as const })),
    { url: '/recruit/privacy', priority: 0.5, changeFrequency: 'yearly' as const },

    // 追加ページ（孤立解消）
    { url: '/cavity/stages', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/concerns/bruxism', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/concerns/tmj', priority: 0.7, changeFrequency: 'weekly' as const },
    { url: '/preventive/cost', priority: 0.7, changeFrequency: 'monthly' as const },
    { url: '/preventive/fluoride', priority: 0.7, changeFrequency: 'monthly' as const },
  ];

  const staticPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${baseUrl}${page.url}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const { contents: articles } = await getArticles(100);
  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/blog/${encodeURIComponent(article.slug || article.id)}`,
    lastModified: article.revisedAt || article.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...new Map([...staticPages, ...articlePages].map(entry => [entry.url, entry])).values()];
}

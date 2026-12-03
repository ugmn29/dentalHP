import { ArticlePage, type Article } from '@/components/kids-articles/ArticlePage';
import articles from '@/components/kids-articles/guidance.json';
import { articleMetadata } from '@/components/kids-articles/article-metadata';

const article = articles.find(article => article.slug === 'mft-training')! as Article;
export const metadata = articleMetadata(article.slug, article.title);
export default function Page() { return <ArticlePage article={article} />; }

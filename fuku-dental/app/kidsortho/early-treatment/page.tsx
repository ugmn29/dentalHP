import { ArticlePage, type Article } from '@/components/kids-articles/ArticlePage';
import articles from '@/components/kids-articles/articles.json';
import { articleMetadata } from '@/components/kids-articles/article-metadata';

const article = articles.find(article => article.slug === 'early-treatment')! as Article;
export const metadata = articleMetadata(article.slug, article.title);
export default function Page() { return <ArticlePage article={article} />; }

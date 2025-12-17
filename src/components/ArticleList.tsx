import type { Article } from '../types/Article';
import ArticleCard from './ArticleCard';

const ArticleList = ({ articles }: { articles: Article[] }) => (
  <div>
    {articles.map((article) => (
      <ArticleCard key={article.id} article={article} />
    ))}
  </div>
);

export default ArticleList;

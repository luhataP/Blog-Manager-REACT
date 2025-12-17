import type { Article } from '../types/Article';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article }: { article: Article }) => (
  <div>
    <h3>{article.title}</h3>
    <p>{article.category} - {article.author}</p>
    <Link to={`/articles/${article.id}`}>Voulez-vous en savoir plus?</Link>
  </div>
);

export default ArticleCard;

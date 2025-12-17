import { useParams } from 'react-router-dom';
import { getArticles } from '../utils/localStorage';

const ArticleDetail = () => {
  const { id } = useParams();
  const article = getArticles().find((a) => a.id === id);

  if (!article) return <p>Article pas trouvé</p>;

  return (
    <div>
      <h2>{article.title}</h2>
      <p><strong>Catégorie:</strong> {article.category}</p>
      <p><strong>Auteur:</strong> {article.author}</p>
      <p>{article.content}</p>
    </div>
  );
};

export default ArticleDetail;

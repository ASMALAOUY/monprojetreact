import { useParams, Link } from 'react-router-dom';
import './Blog.css';

function ArticleDetail({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id.toString() === id);

  if (!article) return <p>Article non trouvé.</p>;

  return (
    <div className="article-detail">
      <h1 className="article-detail__title">{article.titre}</h1>
      <p className="article-detail__content">{article.contenu}</p>
      <Link to="/" className="article-detail__back">
        ← Retour à l'accueil
      </Link>
    </div>
  );
}

export default ArticleDetail;
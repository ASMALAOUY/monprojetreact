import { Link } from 'react-router-dom';
import './Blog.css';

function ArticleList({ articles }) {
  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.id} className="article-list__item">
          <Link to={`/article/${article.id}`} className="article-list__link">
            {article.titre}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ArticleList;
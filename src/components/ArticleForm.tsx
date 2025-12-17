import { useState } from 'react';
import type { Article } from '../types/Article';
import { getArticles, saveArticles } from '../utils/localStorage';
import { useNavigate } from 'react-router-dom';

const ArticleForm = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: Date.now().toString(),
      title,
      category,
      content,
      author,
      createdAt: new Date().toISOString(),
    };
    const articles = getArticles();
    saveArticles([...articles, newArticle]);
    navigate('/articles');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" required />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" required />
      <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" required />
      <button type="submit">Créer</button>
    </form>
  );
};

export default ArticleForm;

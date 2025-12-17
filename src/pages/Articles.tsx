import { useState, useEffect } from 'react';
import type { Article } from '../types/Article';
import { getArticles } from '../utils/localStorage';
import ArticleList from '../components/ArticleList';
import SearchBar from '../components/SearchBar';

const Articles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filtered, setFiltered] = useState<Article[]>([]);

  useEffect(() => {
    const data = getArticles();
    setArticles(data);
    setFiltered(data);
  }, []);

  const handleFilter = ({ name, category, sort }: { name: string; category: string; sort: 'asc' | 'desc' }) => {
    let result = [...articles];
    if (name) result = result.filter((a) => a.title.includes(name));
    if (category) result = result.filter((a) => a.category.includes(category));
    result.sort((a, b) => sort === 'asc' ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt));
    setFiltered(result);
  };

  return (
    <div>
      <SearchBar onFilter={handleFilter} />
      <ArticleList articles={filtered} />
    </div>
  );
};

export default Articles;

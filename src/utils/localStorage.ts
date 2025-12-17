import type { Article } from '../types/Article';

export const getArticles = (): Article[] => {
    const data = localStorage.getItem('articles');
    return data ? JSON.parse(data) : [];
};

export const saveArticles = (articles: Article[]): void => {
    localStorage.setItem('articles', JSON.stringify(articles));
};
# Blog Manager
![alt text](image.png)

## Project Description
A simple blog manager built with React and TypeScript using localStorage.

## Technologies
- React
- TypeScript
- Vite
- Prettier
- ESLint

## Installation
```bash
npm install
```

## Run the Project
```bash
npm run dev
```

## Code Structure & Component Overview

The project is organized around functional React components in TypeScript, with data management via `localStorage`. Here is an overview of the main files and their roles:

### `ArticleForm.tsx`
This component displays a form for creating a new article. It uses `useState` hooks to manage the form fields (title, category, content, author). Upon submission:
- An `Article` object is created with a unique ID and creation date.
- Existing articles are retrieved via `getArticles()`.
- The new article is added and saved with `saveArticles()`.
- The user is redirected to the list of articles using `useNavigate()`.

### `ArticleCard.tsx`
This component displays an individual card for an article:
- It shows the title, category, and author.
- It provides a link to the article details page (`/articles/:id`).

### `ArticleList.tsx`
This component receives an array of articles and uses `ArticleCard` to display them one by one. It is used on the main page to display all filtered articles.

### `Articles.tsx`
Main page that displays all articles:
- Uses `useEffect` to load articles from `localStorage`.
- Manages a `filtered` state to display articles according to search criteria.
- Integrates the `SearchBar` component to filter by title, category, and creation date (ascending/descending).
- Displays results with `ArticleList`.

### `ArticleDetail.tsx`
Article details page:
- Uses `useParams()` to retrieve the `id` from the URL.
- Searches for the corresponding article in `localStorage`.
- Displays complete information: title, category, author, content.


## Author
Paulin Loïc Luhata

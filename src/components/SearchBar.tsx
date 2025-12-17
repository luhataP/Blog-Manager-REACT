import { useState } from 'react';

interface Props {
  onFilter: (filters: { name: string; category: string; sort: 'asc' | 'desc' }) => void;
}

const SearchBar = ({ onFilter }: Props) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState<'asc' | 'desc'>('desc');

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Rechercher par nom" />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Catégorie" />
      <select value={sort} onChange={(e) => setSort(e.target.value as 'asc' | 'desc')}>
        <option value="desc">Les plus récents</option>
        <option value="asc">Les plus anciens</option>
      </select>
      <button onClick={() => onFilter({ name, category, sort })}>Filtrer</button>
    </div>
  );
};

export default SearchBar;

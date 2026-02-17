import React from 'react';
import './SearchBar.css';

interface Props {
  onSearch: (query: string) => void;
  initialValue?: string;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search launches..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;

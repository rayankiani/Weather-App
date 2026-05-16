import React, { useState } from 'react';
import '../styles/SearchBar.css';

const SearchBar = ({ onSearch, recentSearches }) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city) => {
    setQuery('');
    setShowSuggestions(false);
    onSearch(city);
  };

  return (
    <div className="search-bar-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          />
          <button type="submit" className="search-button">
            Search
          </button>
        </div>

        {/* Recent Searches Suggestions */}
        {showSuggestions && recentSearches.length > 0 && (
          <div className="suggestions-dropdown">
            <p className="suggestions-title">Recent Searches</p>
            {recentSearches.map((city, index) => (
              <div
                key={index}
                className="suggestion-item"
                onClick={() => handleSuggestionClick(city)}
              >
                <span className="suggestion-icon">🕐</span>
                {city}
              </div>
            ))}
          </div>
        )}
      </form>
    </div>
  );
};

export default SearchBar;

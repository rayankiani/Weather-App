import React from 'react';
import '../styles/FavoriteCities.css';

const FavoriteCities = ({ cities, onCityClick, onRemove }) => {
  return (
    <div className="favorite-cities-section">
      <h2 className="section-title">Favorite Cities</h2>
      <div className="favorite-cities-grid">
        {cities.map((city, index) => (
          <div key={index} className="favorite-city-card">
            <button
              className="city-name-btn"
              onClick={() => onCityClick(city)}
            >
              📍 {city}
            </button>
            <button
              className="remove-favorite-btn"
              onClick={() => onRemove(city)}
              title="Remove from favorites"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriteCities;

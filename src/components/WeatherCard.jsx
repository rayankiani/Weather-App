import React from 'react';
import { getWeatherIcon, convertTemp } from '../utils/helpers';
import '../styles/WeatherCard.css';

const WeatherCard = ({ data, tempUnit, isFavorite, onToggleFavorite }) => {
  const temperature = convertTemp(data.main.temp, tempUnit);
  const feelsLike = convertTemp(data.main.feels_like, tempUnit);
  const date = new Date();

  return (
    <div className="weather-card main-card">
      <div className="card-header">
        <div className="location-info">
          <h2 className="city-name">{data.name}, {data.sys.country}</h2>
          <p className="date-time">
            {date.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <button 
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="weather-icon-large">
            {getWeatherIcon(data.weather[0].icon, 'large')}
          </div>
          <div className="temp-display">
            <h1 className="temperature">{Math.round(temperature)}°</h1>
            <p className="temp-unit">{tempUnit === 'celsius' ? 'Celsius' : 'Fahrenheit'}</p>
          </div>
        </div>

        <div className="weather-description">
          <h3 className="condition">{data.weather[0].main}</h3>
          <p className="condition-detail">{data.weather[0].description}</p>
          <p className="feels-like">Feels like {Math.round(feelsLike)}°</p>
        </div>
      </div>

      <div className="temp-range">
        <div className="temp-item">
          <span className="label">High</span>
          <span className="value">{Math.round(convertTemp(data.main.temp_max, tempUnit))}°</span>
        </div>
        <div className="temp-divider"></div>
        <div className="temp-item">
          <span className="label">Low</span>
          <span className="value">{Math.round(convertTemp(data.main.temp_min, tempUnit))}°</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

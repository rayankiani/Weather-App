import React from 'react';
import { getWeatherIcon, convertTemp } from '../utils/helpers';
import '../styles/ForecastCard.css';

const ForecastCard = ({ data, tempUnit }) => {
  const date = new Date(data.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  
  const tempMin = convertTemp(data.main.temp_min, tempUnit);
  const tempMax = convertTemp(data.main.temp_max, tempUnit);

  return (
    <div className="forecast-card">
      <div className="forecast-header">
        <h4 className="forecast-day">{dayName}</h4>
        <p className="forecast-date">{dateStr}</p>
      </div>
      
      <div className="forecast-icon">
        {getWeatherIcon(data.weather[0].icon, 'medium')}
      </div>
      
      <div className="forecast-temps">
        <span className="forecast-temp-high">{Math.round(tempMax)}°</span>
        <span className="forecast-temp-divider">/</span>
        <span className="forecast-temp-low">{Math.round(tempMin)}°</span>
      </div>
      
      <p className="forecast-condition">{data.weather[0].main}</p>
      
      <div className="forecast-details">
        <span className="forecast-detail">
          <span className="detail-icon">💧</span>
          {data.main.humidity}%
        </span>
        <span className="forecast-detail">
          <span className="detail-icon">💨</span>
          {Math.round(data.wind.speed * 3.6)} km/h
        </span>
      </div>
    </div>
  );
};

export default ForecastCard;

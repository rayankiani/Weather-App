import React from 'react';
import { getWeatherIcon, convertTemp } from '../utils/helpers';
import '../styles/HourlyForecast.css';

const HourlyForecast = ({ data, tempUnit }) => {
  // Get next 24 hours (8 entries, each 3 hours apart)
  const hourlyData = data.list.slice(0, 8);

  const formatHour = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      hour12: true 
    });
  };

  return (
    <div className="hourly-forecast-section">
      <h2 className="section-title">Hourly Forecast</h2>
      <div className="hourly-scroll-container">
        <div className="hourly-forecast-grid">
          {hourlyData.map((hour, index) => (
            <div key={index} className="hourly-card">
              <p className="hourly-time">
                {index === 0 ? 'Now' : formatHour(hour.dt)}
              </p>
              <div className="hourly-icon">
                {getWeatherIcon(hour.weather[0].icon, 'small')}
              </div>
              <p className="hourly-temp">
                {Math.round(convertTemp(hour.main.temp, tempUnit))}°
              </p>
              <p className="hourly-condition">{hour.weather[0].main}</p>
              <div className="hourly-details">
                <span className="hourly-detail">
                  💧 {hour.main.humidity}%
                </span>
                <span className="hourly-detail">
                  💨 {Math.round(hour.wind.speed * 3.6)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;

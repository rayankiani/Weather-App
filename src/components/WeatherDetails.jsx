import React from 'react';
import { formatTime } from '../utils/helpers';
import '../styles/WeatherDetails.css';

const WeatherDetails = ({ data }) => {
  const details = [
    {
      icon: '💧',
      label: 'Humidity',
      value: `${data.main.humidity}%`,
      description: 'Current humidity level'
    },
    {
      icon: '💨',
      label: 'Wind Speed',
      value: `${Math.round(data.wind.speed * 3.6)} km/h`,
      description: `Direction: ${data.wind.deg}°`
    },
    {
      icon: '👁️',
      label: 'Visibility',
      value: `${(data.visibility / 1000).toFixed(1)} km`,
      description: 'Current visibility range'
    },
    {
      icon: '🌡️',
      label: 'Pressure',
      value: `${data.main.pressure} hPa`,
      description: 'Atmospheric pressure'
    },
    {
      icon: '🌅',
      label: 'Sunrise',
      value: formatTime(data.sys.sunrise, data.timezone),
      description: 'Morning sunrise time'
    },
    {
      icon: '🌇',
      label: 'Sunset',
      value: formatTime(data.sys.sunset, data.timezone),
      description: 'Evening sunset time'
    }
  ];

  return (
    <div className="weather-details-section">
      <h2 className="section-title">Weather Details</h2>
      <div className="details-grid">
        {details.map((detail, index) => (
          <div key={index} className="detail-card">
            <div className="detail-icon">{detail.icon}</div>
            <div className="detail-content">
              <p className="detail-label">{detail.label}</p>
              <h3 className="detail-value">{detail.value}</h3>
              <p className="detail-description">{detail.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;

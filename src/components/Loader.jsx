import React from 'react';
import '../styles/Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        {/* Animated Weather Icon Loader */}
        <div className="weather-loader">
          <div className="sun">
            <div className="ray"></div>
            <div className="ray"></div>
            <div className="ray"></div>
            <div className="ray"></div>
          </div>
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
        </div>
        <p className="loading-text">Loading weather data...</p>
      </div>

      {/* Skeleton Loaders */}
      <div className="skeleton-wrapper">
        {/* Main Card Skeleton */}
        <div className="skeleton-card main-skeleton">
          <div className="skeleton-header">
            <div className="skeleton-line skeleton-title"></div>
            <div className="skeleton-line skeleton-subtitle"></div>
          </div>
          <div className="skeleton-body">
            <div className="skeleton-circle"></div>
            <div className="skeleton-temp"></div>
          </div>
        </div>

        {/* Details Grid Skeleton */}
        <div className="skeleton-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="skeleton-card">
              <div className="skeleton-icon"></div>
              <div className="skeleton-line"></div>
              <div className="skeleton-line short"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loader;

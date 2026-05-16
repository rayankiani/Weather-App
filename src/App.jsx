import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import HourlyForecast from './components/HourlyForecast';
import WeatherDetails from './components/WeatherDetails';
import FavoriteCities from './components/FavoriteCities';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import './styles/App.css';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5';

const getApiErrorMessage = (status, fallbackMessage) => {
  if (status === 401) return 'Invalid API key. Please check your OpenWeather API key.';
  if (status === 404) return 'City not found. Please check the spelling and try again.';
  return fallbackMessage || 'Unable to fetch weather data. Please try again.';
};

const getGeolocationErrorMessage = (geoError) => {
  if (!geoError) return 'Unable to access your location.';
  if (geoError.code === 1) return 'Location permission denied. Please allow location access in your browser settings.';
  if (geoError.code === 2) return 'Location unavailable. Please check your GPS or internet connection.';
  if (geoError.code === 3) return 'Location request timed out. Please try again.';
  return 'Unable to detect your location. Please try again.';
};

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [tempUnit, setTempUnit] = useState('celsius');
  const [recentSearches, setRecentSearches] = useState([]);
  const [favoriteCities, setFavoriteCities] = useState([]);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedUnit = localStorage.getItem('tempUnit');
    const savedRecent = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const savedFavorites = JSON.parse(localStorage.getItem('favoriteCities') || '[]');

    if (savedTheme) setDarkMode(savedTheme === 'dark');
    if (savedUnit) setTempUnit(savedUnit);
    setRecentSearches(savedRecent);
    setFavoriteCities(savedFavorites);

    // Get user's location on first load
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (geoError) => {
          setError(getGeolocationErrorMessage(geoError));
          fetchWeatherByCity('London');
        },
        { timeout: 12000, enableHighAccuracy: true }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      fetchWeatherByCity('London');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save theme preference
  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    document.body.className = darkMode ? 'dark-mode' : 'light-mode';
  }, [darkMode]);

  // Save temperature unit
  useEffect(() => {
    if (tempUnit) localStorage.setItem('tempUnit', tempUnit);
  }, [tempUnit]);

  // Get user's geolocation
  const getUserLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (geoError) => {
          console.error('Geolocation error:', geoError);
          setError(getGeolocationErrorMessage(geoError));
          // Default to a major city if geolocation fails
          fetchWeatherByCity('London');
        },
        { timeout: 12000, enableHighAccuracy: true }
      );
    } else {
      setError('Geolocation is not supported by this browser.');
      fetchWeatherByCity('London');
    }
  };

  // Fetch weather by coordinates
  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`),
        fetch(`${API_BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`)
      ]);

      if (!weatherRes.ok || !forecastRes.ok) {
        const errorMessage = getApiErrorMessage(weatherRes.status || forecastRes.status);
        throw new Error(errorMessage);
      }

      const weather = await weatherRes.json();
      const forecast = await forecastRes.json();

      setWeatherData(weather);
      setForecastData(forecast);
    } catch (err) {
      setError(err.message || 'Unable to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by city name
  const fetchWeatherByCity = async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const [weatherRes, forecastRes] = await Promise.all([
        fetch(`${API_BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`),
        fetch(`${API_BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`)
      ]);

      if (!weatherRes.ok || !forecastRes.ok) {
        const errorBody = await weatherRes.json().catch(() => ({}));
        const errorMessage = getApiErrorMessage(
          weatherRes.status || forecastRes.status,
          errorBody?.message
        );
        throw new Error(errorMessage);
      }

      const weather = await weatherRes.json();
      const forecast = await forecastRes.json();

      setWeatherData(weather);
      setForecastData(forecast);

      // Add to recent searches
      addToRecentSearches(city);
    } catch (err) {
      setError(err.message || 'Unable to fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Add city to recent searches
  const addToRecentSearches = (city) => {
    const updatedSearches = [city, ...recentSearches.filter(c => c.toLowerCase() !== city.toLowerCase())].slice(0, 5);
    setRecentSearches(updatedSearches);
    localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
  };

  // Toggle favorite city
  const toggleFavorite = (cityName) => {
    let updatedFavorites;
    if (favoriteCities.includes(cityName)) {
      updatedFavorites = favoriteCities.filter(c => c !== cityName);
    } else {
      updatedFavorites = [...favoriteCities, cityName];
    }
    setFavoriteCities(updatedFavorites);
    localStorage.setItem('favoriteCities', JSON.stringify(updatedFavorites));
  };

  // Get weather background class
  const getWeatherBackground = () => {
    if (!weatherData) return 'default-bg';
    
    const weatherCondition = weatherData.weather[0].main.toLowerCase();
    const isNight = weatherData.weather[0].icon.includes('n');

    if (isNight) return 'night-bg';
    if (weatherCondition.includes('clear')) return 'clear-bg';
    if (weatherCondition.includes('cloud')) return 'cloudy-bg';
    if (weatherCondition.includes('rain') || weatherCondition.includes('drizzle')) return 'rainy-bg';
    if (weatherCondition.includes('snow')) return 'snowy-bg';
    if (weatherCondition.includes('thunder')) return 'stormy-bg';
    
    return 'default-bg';
  };

  return (
    <div className={`app ${getWeatherBackground()}`}>
      {/* Header with controls */}
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1>WeatherLux</h1>
              <p>Premium Weather Experience</p>
            </div>
            
            <div className="header-controls">
              <button 
                className="control-btn"
                onClick={() => setTempUnit(tempUnit === 'celsius' ? 'fahrenheit' : 'celsius')}
                title="Toggle Temperature Unit"
              >
                °{tempUnit === 'celsius' ? 'C' : 'F'}
              </button>
              
              <button 
                className="control-btn"
                onClick={() => setDarkMode(!darkMode)}
                title="Toggle Theme"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              
              <button 
                className="control-btn location-btn"
                onClick={getUserLocation}
                title="Use My Location"
              >
                📍
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Search Section */}
          <SearchBar 
            onSearch={fetchWeatherByCity}
            recentSearches={recentSearches}
          />

          {/* Loading State */}
          {loading && <Loader />}

          {/* Error State */}
          {error && !loading && (
            <ErrorMessage message={error} onRetry={() => setError(null)} />
          )}

          {/* Weather Display */}
          {!loading && !error && weatherData && (
            <div className="weather-content">
              {/* Current Weather Card */}
              <WeatherCard 
                data={weatherData}
                tempUnit={tempUnit}
                isFavorite={favoriteCities.includes(weatherData.name)}
                onToggleFavorite={() => toggleFavorite(weatherData.name)}
              />

              {/* Weather Details Grid */}
              <WeatherDetails 
                data={weatherData}
                tempUnit={tempUnit}
              />

              {/* Hourly Forecast */}
              {forecastData && (
                <HourlyForecast 
                  data={forecastData}
                  tempUnit={tempUnit}
                />
              )}

              {/* 5-Day Forecast */}
              {forecastData && (
                <div className="forecast-section">
                  <h2 className="section-title">5-Days Forecast</h2>
                  <div className="forecast-grid">
                    {forecastData.list
                      .filter((item, index) => index % 8 === 0)
                      .slice(0, 7)
                      .map((item, index) => (
                        <ForecastCard 
                          key={index}
                          data={item}
                          tempUnit={tempUnit}
                        />
                      ))}
                  </div>
                </div>
              )}

              {/* Favorite Cities */}
              {favoriteCities.length > 0 && (
                <FavoriteCities 
                  cities={favoriteCities}
                  onCityClick={fetchWeatherByCity}
                  onRemove={toggleFavorite}
                />
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container">
          <p>Weather data provided by OpenWeather API</p>
          <p>Rayan Ali Kayani © 2025</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

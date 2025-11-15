import { useState, useEffect } from 'react';
import '../styles/Weather.css';

function WeatherApp() {
  const [weather, setWeather] = useState({
    temp: '',
    desc: '',
    icon: ''
  });
  const [city, setCity] = useState('London');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (apiKey) {
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&APIKey=${apiKey}&units=metric`)
        .then(response => {
          if (!response.ok) {
            throw new Error('Failed to fetch weather data');
          }
          return response.json();
        })
        .then(result => {
          setWeather({
            temp: result.main.temp,
            desc: result.weather[0].main,
            icon: result.weather[0].icon
          });
          setError('');
        })
        .catch(err => {
          console.error(err);
          setError('Failed to fetch weather. Please check your API key and city name.');
          setWeather({ temp: '', desc: '', icon: '' });
        });
    }
  }, [city, apiKey]);

  const handleFetch = () => {
    if (!apiKey) {
      setError('Please enter your OpenWeather API key');
      return;
    }
    // Trigger useEffect by updating state
    setCity(city);
  };

  if (!apiKey) {
    return (
      <div className="weather-container">
        <h2>Weather App</h2>
        <div className="weather-input-group">
          <input
            type="text"
            placeholder="Enter your OpenWeather API key"
            value={apiKey}
            onChange={e => setApiKey(e.target.value)}
            className="weather-input"
          />
          <p className="weather-info">
            Get your free API key from{' '}
            <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">
              openweathermap.org
            </a>
          </p>
        </div>
      </div>
    );
  }

  if (error && !weather.icon) {
    return (
      <div className="weather-container">
        <h2>Weather App</h2>
        <div className="weather-input-group">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleFetch()}
            className="weather-input"
          />
          <button onClick={handleFetch} className="weather-button">Fetch Weather</button>
        </div>
        <div className="weather-error">{error}</div>
      </div>
    );
  }

  if (weather.icon) {
    return (
      <div className="weather-container">
        <h2>Weather App</h2>
        <div className="weather-input-group">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={e => setCity(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleFetch()}
            className="weather-input"
          />
          <button onClick={handleFetch} className="weather-button">Fetch Weather</button>
        </div>
        <div className="weather-display">
          <p className="weather-city">{city}</p>
          <p className="weather-temp">Temperature: {Math.round(weather.temp)} °C</p>
          <p className="weather-desc">Description: {weather.desc}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt="Weather icon"
            className="weather-icon"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <h2>Weather App</h2>
      <div className="weather-input-group">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleFetch()}
          className="weather-input"
        />
        <button onClick={handleFetch} className="weather-button">Fetch Weather</button>
      </div>
      <div className="weather-loading">Loading...</div>
    </div>
  );
}

export default WeatherApp;


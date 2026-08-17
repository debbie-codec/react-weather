import React from "react";

const WeatherComponent = ({ weatherData, getWeather, error, city, setCity, loading }) => {

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() !== "") {
      getWeather(city);
    }
  };

  return (
    <div className="weather-component">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="City name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="city-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {loading && (
        <div className="loading-message">
          Loading...
        </div>
      )}

      {weatherData && (
        <div className="weather-info">
          <h2>{weatherData.name}</h2>
          <p className="temperature">{Math.round(weatherData.main.temp)}°C</p>
          <p className="description">{weatherData.weather[0].description}</p>
          <p className="humidity">Humidity: {weatherData.main.humidity}%</p>
          <p className="wind">Wind: {weatherData.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default WeatherComponent;
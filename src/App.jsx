import React, { useState } from "react";
import WeatherComponent from "./WeatherComponent";
import "./App.css";
const App = () => {

  // Stores the weather information
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);


  // Get weather from API
  const getWeather = async (cityName) => {

    try {
      setError(null);
      setWeatherData(null);
      setLoading(true);

      // Get your API key from .env
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      if (!apiKey) {
        throw new Error("API key not configured. Please add VITE_WEATHER_API_KEY to .env file");
      }

      // API URL
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

      // Send request to the API
      const response = await fetch(url);

      // Check if request was successful
      if (!response.ok) {
        throw new Error("City not found");
      }

      // Convert response to JSON
      const data = await response.json();

      // Save weather data
      setWeatherData(data);
      setCity("");

    } catch (error) {
      setError(error.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="app-container">
      <h1>Weather App</h1>
      <WeatherComponent
        weatherData={weatherData}
        getWeather={getWeather}
        error={error}
        city={city}
        setCity={setCity}
        loading={loading}
      />
    </div>
  );
};

export default App;
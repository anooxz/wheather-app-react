import { useState } from "react";
import axios from "axios";
import "./Weather.css";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;

  const fetchWeather = async (searchCity) => {
    const trimmedCity = searchCity.trim();

    if (!trimmedCity) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    if (!apiKey) {
      setError("Missing API key. Add REACT_APP_WEATHER_API_KEY to .env.");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        trimmedCity
      )}&units=metric&appid=${apiKey}`;

      console.log("API URL:", url);

      const response = await axios.get(url);

      console.log("Success:", response.data);

      setWeather(response.data);
    } catch (err) {
      console.log("Full Error:", err);
      console.log("Response:", err.response);

      if (err.response) {
        setError(`${err.response.status}: ${err.response.data.message}`);
      } else {
        setError(err.message);
      }

      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchWeather(city);
  };

  return (
    <main className="weather-app">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Weather Report</p>

          <h1>Search real-time weather for any city.</h1>

          <p>
            Enter a city name and get the latest temperature,
            humidity, wind speed and weather condition.
          </p>
        </div>

        <form className="search-panel" onSubmit={handleSubmit}>
          <label htmlFor="city-input">City</label>

          <div className="search-controls">
            <input
              id="city-input"
              type="text"
              value={city}
              placeholder="Ex: London"
              onChange={(e) => setCity(e.target.value)}
              disabled={loading}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Loading..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          <div className="message error">
            {error}
          </div>
        )}

        {weather && (
          <article className="weather-card">
            <div className="weather-overview">
              <div className="weather-location">
                <h2>
                  {weather.name}, {weather.sys.country}
                </h2>

                <p>
                  {new Date(weather.dt * 1000).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="temperature">
                  {Math.round(weather.main.temp)}°C
                </p>

                <p className="condition">
                  {weather.weather[0].description}
                </p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <h3>Feels Like</h3>
                <p>{Math.round(weather.main.feels_like)}°C</p>
              </div>

              <div className="detail-item">
                <h3>Humidity</h3>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="detail-item">
                <h3>Wind Speed</h3>
                <p>{weather.wind.speed} m/s</p>
              </div>

              <div className="detail-item">
                <h3>Pressure</h3>
                <p>{weather.main.pressure} hPa</p>
              </div>
            </div>
          </article>
        )}
      </section>
    </main>
  );
};

export default Weather;
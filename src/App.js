import React, { useState } from "react";
import "./App.css"

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  async function getWeather() {
    if (!city) {
      setError("Please enter a city name 🌆");
      setWeather(null);
      return;
    }

    setError("");
    setWeather(null);

    try {
      const apiKey = "7d3c72990ce194e42e8e2dee285c161e"; // replace this with your actual OpenWeatherMap API key
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        setError("City not found ❌");
        setWeather(null);
        return;
      }

      setWeather({
        name: data.name,
        temp: data.main.temp,
        wind: data.wind.speed,
        humidity: data.main.humidity,
        description: data.weather[0].description,
      });
    } catch (err) {
      setError("Failed to fetch weather data 😔");
    }
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "70px",
        fontFamily: "Arial Sans-serif",
      }}
    >
      <h2>🌤️ Live City Weather App</h2>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          width: "250px",
          fontSize: "16px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={getWeather}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Get Weather
      </button>
        <br/>
      {/* Error message */}
      {error && (
        <p style={{ color: "red", marginTop: "20px", fontWeight: "bold" }}>
          {error}
        </p>
      )}

      {/* Weather card */}
      {weather && (
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#f8f9fa",
            display: "inline-block",
            padding: "10px 140px",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>📍 {weather.name}</h3>
          <h3>🌡️ {weather.temp}°C</h3>
          <p>💨 Wind: {weather.wind} km/h</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>🌈 {weather.description}</p>
        </div>
      )}
    </div>
  );
}

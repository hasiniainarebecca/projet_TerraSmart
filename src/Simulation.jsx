import React, { useState } from "react";
import axios from "axios";

function Simulation() {
  const [city, setCity] = useState("");
  const [coordinates, setCoordinates] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState("");

  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  const getCoordinates = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/get_coordinates`, {
        params: { city },
      });

      setCoordinates(response.data);
      setError(""); // Réinitialise l'erreur s'il n'y en a pas
    } catch (err) {
      setError("Erreur lors de la récupération des coordonnées.");
      setCoordinates(null);
    }
  };

  const getWeatherData = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/get_climate_data`, {
        params: { city },
      });

      setWeatherData(response.data);
      setError(""); // Réinitialise l'erreur
    } catch (err) {
      setError("Erreur lors de la récupération des données climatiques.");
      setWeatherData(null);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Climat App</h1>
      <input
        type="text"
        value={city}
        onChange={handleCityChange}
        placeholder="Entrez une ville"
        style={{ padding: "10px", marginRight: "10px" }}
      />
      <button onClick={getCoordinates} style={{ padding: "10px", marginRight: "10px" }}>
        Obtenir les coordonnées
      </button>
      <button onClick={getWeatherData} style={{ padding: "10px" }}>
        Obtenir les données climatiques
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {coordinates && (
        <div>
          <h2>Coordonnées</h2>
          <p><strong>Latitude :</strong> {coordinates.latitude}</p>
          <p><strong>Longitude :</strong> {coordinates.longitude}</p>
        </div>
      )}

      {weatherData && (
        <div>
          <h2>Données Climatiques</h2>
          <p><strong>Température :</strong> {weatherData.main.temp} °C</p>
          <p><strong>Pression :</strong> {weatherData.main.pressure} hPa</p>
          <p><strong>Humidité :</strong> {weatherData.main.humidity} %</p>
          <p><strong>Conditions :</strong> {weatherData.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Simulation;
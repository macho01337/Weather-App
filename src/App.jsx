import { useState, useEffect } from 'react'
import { Axios } from 'axios';
import { getWeatherData } from './utils/api';
import { getCityData } from './utils/api';
import './App.css'

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cityInput , setCityInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCity, setSelectedCity] = useState (null);
  
  
   const handleCitySearch = async () => {
    setIsLoading(true);
    try {
      const results = await getCityData(cityInput);
      setSearchResults(results);
      
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false);
    }
  };


  const handleCitySelect = (city) => {
    getWeatherData(city.latitude, city.longitude).then((data) => {
      setCurrentWeather(data);
    });
    setSelectedCity(city);
    setSearchResults([city]);
    setCityInput ('');   
  }
 

  const handleDeleteSearchResults = () => {
    setSearchResults([]);
    setCityInput('');
  }

  const deleteCityFromResults = (cId) => {
    const updatedResults = searchResults.filter(city => city.id !== cId);
    setSearchResults (updatedResults);
  }
  
  
  return (
    <div className="App">
      <h1>Weather App</h1>
      <div className="search-bar">
        <input
          type="text"
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          placeholder="Enter city name"
          />
        <button onClick={handleCitySearch}>Search</button>
       { searchResults.length > 0 && (
        <ul className="search-results">
          {searchResults.map((city) => (
            <li key={city.id}>
              <div onClick={() => handleCitySelect(city)}>
               <p>{city.name}, {city.country}</p> 
              <p>Lat: {city.latitude}, Lon: {city.longitude}</p>
              </div>
              <button onClick={() => deleteCityFromResults(city.id)}>X</button>
            </li>
          ))}
          <button onClick={handleDeleteSearchResults}>Clear Results</button>
        </ul>
  
       )}
              {selectedCity && (
          <div className="weather-info">
            <h2>
              Weather in {selectedCity.name}, {selectedCity.country}
            </h2>
            {currentWeather ? (
              <>
                <p>Temperature: {currentWeather.current.temperature_2m} °C</p>
                <p>Wind Speed: {currentWeather.current.wind_speed_10m} km/h</p>
              </>
            ) : (
              <p>Loading weather data...</p>
            )}
          </div>
        )}
        </div>
    </div>      
  )
}

export default App

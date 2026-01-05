import { useState, useEffect } from 'react'
import { Axios } from 'axios';
import { getWeatherData } from './utils/api';
import { getCityData } from './utils/api';
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cityInput , setCityInput] = useState('');
  const [ searchResults, setSearchResults] = useState([]);
  const [ selectedCity, setSelectedCity] = useState (null);
  
  
  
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
    setSelectedCity (city);
    setCityInput(`${city.name}, ${city.country}`);
    getWeatherData(city.latitude, city.longitude);
    setSearchResults ([]);
    setCityInput ('');     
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
            <li key={city.id} onClick={() => handleCitySelect(city)}>
              {city.name}, {city.country} 
              <p>Lat: {city.latitude}, Lon: {city.longitude}</p>
              <p>Current Temp: {city.current.temperature_2m}°C</p>
            </li>
          ))}
        </ul>
       )}
      </div>
 </div>
  )
}

export default App

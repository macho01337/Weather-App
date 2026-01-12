import { useState, useEffect } from 'react'
import { getWeatherData } from './utils/api';
import { getCityData } from './utils/api';
import CurrentWeather from './components/CurrentWeather';
import SearchBar from './components/SearchBar';
import ForeCast from './components/ForeCast';
import './index.css';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cityInput , setCityInput] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCity, setSelectedCity] = useState (null);
  const [dailyForecast, setDailyForecast] = useState (null);
  
  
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
      setDailyForecast(data.daily);
    });
    setSelectedCity(city);
    setSearchResults([city]);
    setCityInput ('');   
  }



  const handleDeleteSearchResults = () => {
    setSearchResults([]);
    setCityInput('');
    selectedCity && setSelectedCity(null);
    currentWeather && setCurrentWeather(null);
    dailyForecast && setDailyForecast(null);
  }

  const deleteCityFromResults = (cId) => {
    const updatedResults = searchResults.filter(city => city.id !== cId);
    setSearchResults (updatedResults);
    setCurrentWeather(null);
    setDailyForecast(null);
  }
  
  
  return (
   <div className="app">
      <h1 className="title"> Weather App | 🌩️</h1>
    <div className="app-container">
      <SearchBar   
                 cityInput={cityInput}
                 onCityInputChange={setCityInput}
                 onSearch={handleCitySearch} 
                 searchResults={searchResults}  
                 onCitySelect={handleCitySelect}
                 handleDeleteSearchResults={handleDeleteSearchResults}
                 deleteCityFromResults={deleteCityFromResults}   
                 />
      <CurrentWeather  data={currentWeather}/>
   {dailyForecast && <ForeCast daily={dailyForecast} />}
    </div>  
   </div>      
  )
}

export default App

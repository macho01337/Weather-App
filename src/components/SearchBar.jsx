import React, {useState} from 'react'
import { Search } from 'lucide-react'
import "../styles/SearchBar.css";

const SearchBar = ({cityInput, onCityInputChange, onSearch, searchResults, onCitySelect,deleteCityFromResults}) => {
  

  return (
    <div className="search-bar">
        <input
          type="text"
          value={cityInput}
          onChange={(e) => onCityInputChange(e.target.value)}
          placeholder="Enter city name"
          className="city-input"
          />
        <button onClick={onSearch} className="search-button"><Search /></button>
       { searchResults.length > 0 && (
        <ul className="search-results">
          {searchResults.map((city) => (
            <li key={city.id} className="result-item">
              <div onClick={() => onCitySelect(city)} className="city-info">
               <p className="city-name">{city.name}, {city.country}</p> 
               <p className="city-coordinates">Lat: {city.latitude}, Lon: {city.longitude}</p>
              </div>
              <button onClick={() => deleteCityFromResults(city.id)} className="delete-city" >X</button>
            </li>
          ))}
        </ul>
       )}
    </div>
  )
}

export default SearchBar

import React, {useState} from 'react'

const SearchBar = ({cityInput, onCityInputChange, onSearch, searchResults, onCitySelect, handleDeleteSearchResults, deleteCityFromResults}) => {
  return (
    <div className="search-bar">
        <input
          type="text"
          value={cityInput}
          onChange={(e) => onCityInputChange(e.target.value)}
          placeholder="Enter city name"
          />
        <button onClick={onSearch}>Search</button>
       { searchResults.length > 0 && (
        <ul className="search-results">
          {searchResults.map((city) => (
            <li key={city.id}>
              <div onClick={() => onCitySelect(city)}>
               <p>{city.name}, {city.country}</p> 
              <p>Lat: {city.latitude}, Lon: {city.longitude}</p>
              </div>
              <button onClick={() => deleteCityFromResults(city.id)}>X</button>
            </li>
          ))}
          <button onClick={handleDeleteSearchResults}>Clear Results</button>
        </ul>
       )}
        </div>
  )
}

export default SearchBar

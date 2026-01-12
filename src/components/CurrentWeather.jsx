import React, {useState, useEffect} from 'react'
import Sun from '../data/sun.svg'
import CloudSun from '../data/cloud-sun.svg'
import Rain from '../data/rain.svg'
import Snow from '../data/snow.svg'
import '../styles/CurrentWeather.css'


const CurrentWeather = ({data}) => {
    let icon = '';

    if (!data || !data.current) {
      return null;
    }
  

  switch (true) {
    case (data?.current.weather_code >= 0 && data?.current.weather_code <= 2):
      icon = <img src={Sun} alt="Sunny" width="96" height="86" />;
      break;
    case (data?.current.weather_code >= 3 && data?.current.weather_code <= 48):
      icon = <img src={CloudSun} alt="Cloud-Sun" width="96" height="86" />;
      break;
    case (data?.current.weather_code >= 51 && data?.current.weather_code <= 67):
      icon = <img src={Rain} alt="Rain" width="96" height="86"/>;
      break;
    case (data?.current.weather_code >= 71 && data?.current.weather_code <= 86):
      icon = <img src={Snow} alt="Snow" width="96" height="86" />;
      break;
    default:
      icon = '🌈';
  }


  
  return (
    <div className="current-weather-card">
      { data ? (
        <>
        <div className="details-grid">
          <h2 className="current-weather-title">Current Weather in: {data.timezone}</h2>
          <p className="current-temp">🌡️ Temperature: <span className="temperature-span">{data.current.temperature_2m}</span> °C</p>
          <p className="wind-speed">💨 Wind Speed: <span className="wind-span">{data.current.wind_speed_10m}</span> km/h</p>
          <p className="humidity">💦 Humidity: <span className="humidity-span">{data.current.relative_humidity_2m}</span> %</p>
          <p className="weather-icon"> {icon}</p>
        </div>
        </>
      ) : (
        <p className="search-city">Please search for a city to see the current weather.</p>
      )}
      
    </div>
  )
}

export default CurrentWeather

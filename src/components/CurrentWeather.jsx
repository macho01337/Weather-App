import React, {useState, useEffect} from 'react'
import { Sun } from 'lucide-react';
import { CloudSun } from 'lucide-react';
import { CloudDrizzle } from 'lucide-react';
import { Snowflake } from 'lucide-react';

const CurrentWeather = ({data}) => {
    let icon = '';

  switch (true) {
    case (data?.current.weather_code >= 0 && data?.current.weather_code <= 2):
      icon = <Sun size={80} color="#ffff00" /> ;
      break;
    case (data?.current.weather_code >= 3 && data?.current.weather_code <= 48):
      icon = <CloudSun size={96} color="#000000" strokeWidth={1} />;
      break;
    case (data?.current.weather_code >= 51 && data?.current.weather_code <= 67):
      icon = <CloudDrizzle size={96} color="#000000" strokeWidth={1} />;
      break;
    case (data?.current.weather_code >= 71 && data?.current.weather_code <= 77):
      icon = <Snowflake size={96} color="#00ffff" strokeWidth={1} />;
      break;
    default:
      icon = '🌈';
  }


  
  
  return (
    <div className="current-weather">
      { data ? (
        <>
          <h2>Current Weather</h2>
          <p>Temperature: {data.current.temperature_2m} °C</p>
          <p>Wind Speed: {data.current.wind_speed_10m} km/h</p>
          <p>moisture: {data.current.relative_humidity_2m} %</p>
          <p>Weather Code: {icon}</p>
        </>
      ) : (
        <p>No weather data available.</p>
      )}
      
    </div>
  )
}

export default CurrentWeather

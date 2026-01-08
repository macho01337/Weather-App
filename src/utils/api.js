import { Axios } from "axios";
import { useState, useEffect} from "react";

export async function getWeatherData(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&timezone=auto`;
  
 
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Greška pri učitavanju vremena: ${response.status}`);
    }

    const data = await response.json();
    return data;
    } catch (error) {
      throw new Error('Network response was not ok');
    }
}


export async function getCityData(cityName) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=4&language=en`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('City not found');
    const data = await response.json();
    return data.results;
}
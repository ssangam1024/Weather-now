import { useState, useEffect } from 'react';
import './Report.css';

export function WeatherReport({city}){
  console.log("City prop:", city);
    const [weather, setWeather ]  = useState(null);
    
    useEffect(() => {
      if (!city.trim()) return ;

       fetch( `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=3f55b1b92d589fb271fc0610285f48b2&units=metric`) 
      .then(response => response.json())
      .then(data => {
        setWeather(data);
      });
    },[city]);
    return(
         
        <div className="result">
           {weather ? (
                <>
                    <p>City: {weather.name}</p>
                    <p>Temperature: {(weather?.main?.temp).toFixed(1)}°C / {((weather?.main?.temp * 9) / 5 + 32).toFixed(1)}°F </p>
                    <p>Humidity: {weather?.main?.humidity}%</p>
                    <p>Wind Speed: {weather?.wind?.speed} km/h</p>
                    <p>FeelsLike: {(weather?.main?.feels_like ).toFixed(0)}°C </p>
                </>
              ) : (
        <p>Enter a city name</p> ) }
        </div>
    )
}
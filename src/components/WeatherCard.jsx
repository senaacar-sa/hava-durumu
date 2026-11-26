import {getWeatherInfo}  from "../utils/getWeatherInfo";
import  Forecast  from "../components/Forecast";
function WeatherCard({weather}){

     const info =  getWeatherInfo(weather.code) ;
     return(

<div className="weather-card">
  <p className="location">     📍 Şehir, Ülke: {weather.name} / {weather.country}</p>
  <p className="condition">Hava durumu: {info.label}   <span className="weather-icon"> {info.icon}</span>   </p>

  <p className="temperature">{Math.round(weather.temperature)}°C</p>
  
  <div className="details">
    <span>💧 Nem (%): {weather.humidity}</span>
    <span> 💨 Rüzgar (km/s): {weather.wind}</span>
    </div>
    <Forecast days={weather.forecast}/>
    </div>

  
        
     );

}
export default WeatherCard;
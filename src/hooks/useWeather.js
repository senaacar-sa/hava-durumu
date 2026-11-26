import { useState, useEffect } from "react";

export function useWeather() {
  // 1) weather, loading, error state'leri
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 2) handleSearch fonksiyonu (tamamı)
async function handleSearch(query) {
    if (query.trim() === "") return;
    
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=tr`,
      );
      const data = await response.json();

      if (!data.results) {
        throw new Error("Şehir bulunamadı 😕");
      }
      

      const city = data.results[0];
      const responseTemp = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
      );
      if (!responseTemp.ok) {
  throw new Error("Hava durumu bilgisi alınamadı 😕");
}
      const weatherData = await responseTemp.json();

      const forecast = weatherData.daily.time.map((date, i) => ({
      date:date,//  date
      code:weatherData.daily.weather_code[i],//  code
      max:weatherData.daily.temperature_2m_max[i],//  max
      min:weatherData.daily.temperature_2m_min[i],// min
      }))
      setWeather({
        name: city.name,
        country: city.country,
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code,
        forecast: forecast,
      });
      console.log(forecast);
      localStorage.setItem("city", city.name);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // 3) açılıştaki useEffect
  useEffect(()=>{
  const city=localStorage.getItem('city');
   if(city){ handleSearch(city)}}
  ,[])
  return { weather, loading, error, search: handleSearch };
}
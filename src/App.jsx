
import SearchForm from "./components/SearchForm";
import WeatherCard from "./components/WeatherCard";
import "./App.css";
import { useWeather } from "./hooks/useWeather";
function App() {
  
const { weather, loading, error, search } = useWeather();
  
  return (
    <div className="app">
    
      <h1>🌤️ Hava Durumu</h1>

      <SearchForm loading={loading} onSearch={search} />

      {loading && <p className="message" >⏳ Yükleniyor...</p>}
      {error && <p className="message error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    
    </div>
  );
}

export default App;

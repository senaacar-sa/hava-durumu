import  {getWeatherInfo}  from "../utils/getWeatherInfo";

function Forecast({ days }) {
    var control=0;
  return (
    <ul className="forecast">
      {days.map((day,i) => (
        <li key={day.date} className="forecast-day">
          <span className="forecast-name">
            {i==0 ? "Bugün"  : new Date(day.date).toLocaleDateString("tr-TR", { weekday: "short" })}
          </span>
          <span className="forecast-icon">
            {getWeatherInfo(day.code).icon }
          </span>
          <span className="forecast-temp">
            {Math.round(day.max)} / {Math.round(day.min)}
          </span>
        </li>
                 
      
      ))}
    </ul>
  );
}

export default Forecast;

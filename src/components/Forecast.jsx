import '../styles/Forecast.css'
import Sun from '../data/sun.svg'
import CloudSun from '../data/cloud-sun.svg'
import Rain from '../data/rain.svg'
import Snow from '../data/snow.svg'

const ForeCast = ({daily}) => {
  

  return (
    <div className="forecast-section">
        <h2 className="forecast-title">7-Day Forecast</h2>
      <div className="forecast-grid">
    {daily.time.map((time, i) => {
      const date = new Date(time).toLocaleDateString('hr-HR', { weekday: 'short', day: 'numeric',  month: 'short' })
      const maxTemp = daily.temperature_2m_max[i]
      const minTemp = daily.temperature_2m_min[i]
      const  code  = daily.weather_code[i];
      const avg = ((maxTemp + minTemp) / 2).toFixed(1);
   

      let icon = '';

       switch (true) {
    case (code >= 0 && code <= 2):
      icon = <img src={Sun} alt="Sunny" width="48" height="43" />;
      break;
    case (code >= 3 && code <= 48):
      icon = <img src={CloudSun} alt="Cloudy" width="48" height="43" />;
      break;
    case (code >= 51 && code <= 67):
      icon = <img src={Rain} alt="Rainy" width="48" height="43" />;
      break;
    case (code >= 71 && code <= 86):
      icon = <img src={Snow} alt="Snowy" width="48" height="43" />;
      break;
    default:
      icon = '🌈';


      
  }
  

      return (
        <div key={i} className="forecast-card">
          <div className="container">
          <p className="date"><span className="date-span">{date}</span></p>
          <p  className="max-temp"><span className="max-span">{maxTemp}</span> max/°C</p>
          <p className="min-temp"><span className="min-span">{minTemp}</span> min/°C</p>
          <p className="avg-temp">Average: <span className="avg-span">{avg}</span> °C</p>
          <p className="forecast-icon"> {icon} </p>
          </div>
        </div>
      );
    })}
    </div>
  </div>
  )
}

export default ForeCast


const ForeCast = ({daily}) => {
  
  

  return (
    <div>
  <h2>Prognoza za 7 dana</h2>
  <div className="cards-container">
    {daily.time.map((time, i) => {
      const date = new Date(time).toLocaleDateString('hr-HR', { weekday: 'short', day: 'numeric',  month: 'short' })
      const maxTemp = daily.temperature_2m_max[i]
      const minTemp = daily.temperature_2m_min[i]
      const  code  = daily.weather_code[i];
   

      let icon = '';

       switch (true) {
    case (code >= 0 && code <= 2):
      icon = '☀️';
      break;
    case (code >= 3 && code <= 48):
      icon = '⛅';
      break;
    case (code >= 51 && code <= 67):
      icon = '🌧️';
      break;
    case (code >= 71 && code <= 86):
      icon = '❄️';
      break;
    default:
      icon = '🌈';


      console.log('Daily weather code is ', code);
  }
  

      return (
        <div key={i} className="forecast-card">
          <p>{date}</p>
          <p> {maxTemp} max/°C</p>
          <p> {minTemp} min/°C</p>
          <p> {icon} </p>
        </div>
      );
    })}
  </div>
</div>
  )
}

export default ForeCast


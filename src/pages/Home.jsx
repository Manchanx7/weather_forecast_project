import { CITIES } from '../data.js';
import { useWeather } from '../hooks/useWeather.js';
import WeatherCard from '../components/WeatherCard.jsx';

export default function Home({ cityId, setCityId, unit, setUnit }) {
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES[0];
  const { weather, status, error } = useWeather(city, unit);
  const temperatureUnit = unit === 'fahrenheit' ? '°F' : '°C';

  return (
    <main className="page-shell dashboard-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">YOUR WEATHER, AT A GLANCE</p>
          <h1>Good day, wherever you are.</h1>
          <p className="intro-copy">A little clarity for whatever the sky has planned.</p>
        </div>
        <div className="controls-card">
          <label htmlFor="city-select">Your location</label>
          <select id="city-select" value={city.id} onChange={(event) => setCityId(event.target.value)}>
            {CITIES.map((item) => <option key={item.id} value={item.id}>{item.name}, {item.country}</option>)}
          </select>
          <div className="unit-toggle" role="group" aria-label="Temperature unit">
            <span>Temperature unit</span>
            <span className="toggle-options">
              <button type="button" className={unit === 'celsius' ? 'selected' : ''} aria-pressed={unit === 'celsius'} onClick={() => setUnit('celsius')}>°C</button>
              <button type="button" className={unit === 'fahrenheit' ? 'selected' : ''} aria-pressed={unit === 'fahrenheit'} onClick={() => setUnit('fahrenheit')}>°F</button>
            </span>
          </div>
        </div>
      </section>

      <section className="weather-panel" aria-live="polite" aria-busy={status === 'loading'}>
        <div className="weather-copy">
          <p className="eyebrow">CURRENT CONDITIONS</p>
          <h2>{city.name}<span>, {city.country}</span></h2>
          {status === 'loading' && <p className="status-message">Finding the latest conditions…</p>}
          {status === 'error' && <p className="status-message error-message" role="alert">{error}</p>}
          {status === 'ready' && <p className="condition-line">{weather.label}<span> · </span>Feels like {Math.round(weather.apparent_temperature)}{temperatureUnit}</p>}
          {status === 'ready' && <p className="updated-at">Local time {weather.time.replace('T', ' ')}</p>}
        </div>
        <div className="hero-temperature" aria-label={status === 'ready' ? `${Math.round(weather.temperature_2m)} ${temperatureUnit}` : 'Temperature loading'}>
          <span className="weather-symbol" aria-hidden="true">{weather?.icon ?? '🌤️'}</span>
          <span>{status === 'ready' ? Math.round(weather.temperature_2m) : '—'}<sup>{temperatureUnit}</sup></span>
        </div>
      </section>

      <section className="metrics-grid" aria-label="Weather details">
        <WeatherCard title="Humidity" value={weather?.relative_humidity_2m ?? '—'} unit={weather ? '%' : ''} detail="Relative humidity" icon="💧" />
        <WeatherCard title="Feels like" value={weather ? Math.round(weather.apparent_temperature) : '—'} unit={weather ? temperatureUnit : ''} detail="Perceived temperature" icon="🌡️" />
        <WeatherCard title="Wind" value={weather ? Math.round(weather.wind_speed_10m) : '—'} unit={weather ? ' km/h' : ''} detail="At 10 metres" icon="〰️" />
      </section>
      <p className="data-credit">Weather data by Open-Meteo · Refreshes when you change location or unit</p>
    </main>
  );
}

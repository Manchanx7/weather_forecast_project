import { describeWeather } from '../data.js';

export async function getCurrentWeather(city, unit, signal) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
    temperature_unit: unit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
    wind_speed_unit: 'kmh',
    timezone: 'auto',
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal });
  if (!response.ok) throw new Error('Weather data is temporarily unavailable. Please try again.');
  const data = await response.json();
  if (!data.current) throw new Error('The weather service returned an incomplete response.');
  return { ...data.current, ...describeWeather(data.current.weather_code), time: data.current.time };
}

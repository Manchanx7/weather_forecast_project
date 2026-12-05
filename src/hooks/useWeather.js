import { useEffect, useState } from 'react';
import { getCurrentWeather } from '../services/weatherApi.js';

export function useWeather(city, unit) {
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function loadWeather() {
      setStatus('loading');
      setError('');
      try {
        const data = await getCurrentWeather(city, unit, controller.signal);
        setWeather(data);
        setStatus('ready');
      } catch (requestError) {
        if (requestError.name === 'AbortError') return;
        setError(requestError.message || 'Could not load weather. Check your connection and try again.');
        setStatus('error');
      }
    }
    loadWeather();
    return () => controller.abort();
  }, [city, unit]);

  return { weather, status, error };
}

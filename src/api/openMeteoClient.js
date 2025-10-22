import { OPEN_METEO } from '../utils/constants.js';

export async function geocodeCity(city) {
  const url = new URL(OPEN_METEO.GEOCODING_URL);
  url.searchParams.set('name', city);
  url.searchParams.set('count', '1');
  url.searchParams.set('language', 'pt');
  url.searchParams.set('format', 'json');

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Falha ao buscar geocodificação');
  const data = await res.json();
  if (!data || !data.results || data.results.length === 0) return null;
  const r = data.results[0];
  return {
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
    timezone: r.timezone,
  };
}

export async function getForecast(lat, lon, timezone = 'auto') {
  const url = new URL(OPEN_METEO.FORECAST_URL);
  url.searchParams.set('latitude', String(lat));
  url.searchParams.set('longitude', String(lon));
  url.searchParams.set('current_weather', 'true');
  url.searchParams.set('hourly', 'temperature_2m,relative_humidity_2m,apparent_temperature,windspeed_10m,weathercode,uv_index');
  url.searchParams.set('daily', 'temperature_2m_max,temperature_2m_min,weathercode,sunrise,sunset,precipitation_sum');
  url.searchParams.set('forecast_days', '7');
  url.searchParams.set('timezone', timezone || 'auto');

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('Falha ao buscar previsão');
  const data = await res.json();
  return data;
}

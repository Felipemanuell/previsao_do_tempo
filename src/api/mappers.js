import { WEATHER_CODE } from '../utils/constants.js';

export function mapCurrentWeather(apiData) {
  const cw = apiData?.current_weather;
  if (!cw) return null;

  // tentar achar índices relacionados no hourly pelo timestamp atual
  const hourly = apiData?.hourly || {};
  const times = hourly.time || [];
  const idx = times.indexOf(cw.time);

  const apparent = idx >= 0 ? hourly.apparent_temperature?.[idx] : undefined;
  const humidity = idx >= 0 ? hourly.relative_humidity_2m?.[idx] : undefined;
  const uv = idx >= 0 ? hourly.uv_index?.[idx] : undefined;

  return {
    temperature: cw.temperature, // °C
    windspeed: cw.windspeed,     // km/h
    weathercode: cw.weathercode, // código
    description: WEATHER_CODE[cw.weathercode] || 'Condição desconhecida',
    time: cw.time,
    apparentTemperature: apparent,
    humidity,
    uvIndex: uv,
  };
}

export function mapHourlyNextHours(apiData, hours = 12) {
  const { hourly } = apiData || {};
  if (!hourly) return [];
  const nowIso = apiData?.current_weather?.time;
  const startIdx = Math.max(0, (hourly.time || []).indexOf(nowIso));
  const endIdx = Math.min(startIdx + hours, hourly.time.length);
  const items = [];
  for (let i = startIdx; i < endIdx; i++) {
    items.push({
      time: hourly.time[i],
      temp: hourly.temperature_2m?.[i],
      weathercode: hourly.weathercode?.[i],
    });
  }
  return items;
}

export function mapDailyNextDays(apiData, days = 5) {
  const { daily } = apiData || {};
  if (!daily) return [];
  const items = [];
  const len = Math.min(days, daily.time.length);
  for (let i = 0; i < len; i++) {
    items.push({
      date: daily.time[i],
      tmin: daily.temperature_2m_min?.[i],
      tmax: daily.temperature_2m_max?.[i],
      weathercode: daily.weathercode?.[i],
      sunrise: daily.sunrise?.[i],
      sunset: daily.sunset?.[i],
      precipitation: daily.precipitation_sum?.[i],
    });
  }
  return items;
}

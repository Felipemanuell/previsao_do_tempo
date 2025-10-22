export function formatTemperatureC(value) {
  if (value == null || Number.isNaN(value)) return '—';
  return `${Math.round(value)}°C`;
}

export function formatWindKmh(value) {
  if (value == null || Number.isNaN(value)) return '—';
  return `${Math.round(value)} km/h`;
}

export function formatLatLon(lat, lon) {
  if (lat == null || lon == null) return '';
  return `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
}

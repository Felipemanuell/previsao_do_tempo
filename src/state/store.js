const KEY = 'weather.lastSearch';

export function saveLastCity(city) {
  try { localStorage.setItem(KEY, city); } catch (_) {}
}

export function getLastCity() {
  try { return localStorage.getItem(KEY) || ''; } catch (_) { return ''; }
}

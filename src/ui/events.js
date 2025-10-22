import { geocodeCity, getForecast } from '../api/openMeteoClient.js';
import { mapCurrentWeather, mapHourlyNextHours, mapDailyNextDays } from '../api/mappers.js';
import { validateCityName } from '../utils/validators.js';
import { qs, render, clear } from './dom.js';
import { loadingCard, errorMessage, heroTemplate, hourlyTemplate, dailyTemplate, themeToGradient, getBackgroundImage } from './templates.js';
import { getLastCity, saveLastCity } from '../state/store.js';

// Função para determinar se um gradiente é escuro ou claro
function isDarkGradient(gradient) {
  // Gradientes noturnos são sempre escuros
  if (gradient.includes('0f172a') || gradient.includes('1e293b') || 
      gradient.includes('020617') || gradient.includes('1e1b4b') || 
      gradient.includes('1e3a8a') || gradient.includes('334155')) {
    return true;
  }
  
  // Gradientes de chuva forte e trovoada são escuros
  if (gradient.includes('1e293b') || gradient.includes('4338ca') || 
      gradient.includes('1e40af') || gradient.includes('0ea5e9')) {
    return true;
  }
  
  // Gradientes de neve e nevoeiro são considerados claros
  if (gradient.includes('9ca3af') || gradient.includes('e2e8f0') || 
      gradient.includes('94a3b8') || gradient.includes('cbd5e1')) {
    return false;
  }
  
  // Gradientes de céu limpo e ensolarado são claros
  if (gradient.includes('f59e0b') || gradient.includes('fbbf24')) {
    return false;
  }
  
  // Por padrão, considere gradientes azuis como claros
  return false;
}

const HISTORY_KEY = 'weather.history';

function isNight(isoTime, placeTz) {
  try {
    const hour = new Date(isoTime).getHours();
    return hour < 6 || hour >= 18;
  } catch { return false; }
}

function getHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); } catch { return []; }
}
function setHistory(list) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 8))); } catch {}
}
function addToHistory(city) {
  const list = getHistory();
  const trimmed = city.trim();
  const exists = list.find(c => c.toLowerCase() === trimmed.toLowerCase());
  const updated = [trimmed, ...(!exists ? list : list.filter(c => c.toLowerCase() !== trimmed.toLowerCase()))];
  setHistory(updated);
}

export function initEvents() {
  const form = qs('#city-form');
  const input = qs('#city-input');
  const feedback = qs('#feedback');
  const hero = qs('#hero');
  const hourly = qs('#hourly');
  const hourlyWrap = document.querySelector('.hourly');
  const daily = qs('#daily');
  const dailyWrap = document.querySelector('.daily');
  const historySel = document.getElementById('history');
  const geoBtn = document.getElementById('geo-btn');

  function syncHistorySelect() {
    const list = getHistory();
    historySel.innerHTML = '<option value="">Histórico de cidades</option>' + list.map(c => `<option value="${c}">${c}</option>`).join('');
  }

  function showLoading() {
    hero.hidden = false; hourlyWrap.hidden = false; dailyWrap.hidden = false;
    render(hero, loadingCard());
    render(hourly, '<div class="skeleton" style="height:84px;"></div>');
    render(daily, '<div class="skeleton" style="height:120px;"></div>');
  }

  async function searchByCity(city) {
    clear(feedback);
    showLoading();
    try {
      const place = await geocodeCity(city);
      if (!place) {
        render(feedback, `<span class="error">Cidade não encontrada.</span>`);
        hero.hidden = hourlyWrap.hidden = dailyWrap.hidden = true;
        return;
      }
      await searchByCoords(place.latitude, place.longitude, place);
      addToHistory(place.name);
      saveLastCity(place.name);
      syncHistorySelect();
    } catch (err) {
      console.error(err);
      render(feedback, `<span class="error">Erro ao buscar dados.</span>`);
    }
  }

  async function searchByCoords(lat, lon, placeMeta) {
    try {
      const forecast = await getForecast(lat, lon, placeMeta?.timezone);
      const current = mapCurrentWeather(forecast);
      const hourlyItems = mapHourlyNextHours(forecast);
      const dailyItems = mapDailyNextDays(forecast);

      const theme = isNight(current.time, placeMeta?.timezone) ? 'night' : 'day';
      
      // Aplicar a imagem de fundo ao body
      const mainContainer = document.querySelector('main.container');
      const backgroundImage = getBackgroundImage(theme, current.weathercode);
      document.body.style.backgroundImage = `url('${backgroundImage}')`;
      
      // Definir a cor do texto baseada no tema
      document.body.style.setProperty('--text-color', theme === 'night' ? 'white' : '#0f172a');
      
      // Adicionar classe para estilizar o container
      mainContainer.classList.add('weather-themed');
      
      // Aplicar o mesmo estilo ao header e footer
      const header = document.querySelector('.app-header');
      const footer = document.querySelector('.app-footer');
      
      // Já definimos a cor do texto baseada no tema acima
       // document.body.style.setProperty('--text-color', theme === 'night' ? 'white' : '#0f172a');

      render(hero, heroTemplate({ name: placeMeta?.name || 'Sua localização', admin1: placeMeta?.admin1, country: placeMeta?.country }, { latitude: lat, longitude: lon }, current, theme));
      render(hourly, hourlyTemplate(hourlyItems));
      render(daily, dailyTemplate(dailyItems));

      hero.hidden = false; hourlyWrap.hidden = false; dailyWrap.hidden = false;
      render(feedback, `<span class="success">Última atualização: ${new Date(current.time).toLocaleString()}</span>`);
    } catch (err) {
      console.error(err);
      render(hero, errorMessage('Ocorreu um erro ao buscar dados.'));
      hero.hidden = hourlyWrap.hidden = dailyWrap.hidden = true;
    }
  }

  async function handleSearch(evt) {
    evt.preventDefault();
    const v = validateCityName(input.value);
    if (!v.ok) { render(feedback, `<span class="error">${v.error}</span>`); return; }
    await searchByCity(v.value);
  }

  form.addEventListener('submit', handleSearch);

  historySel.addEventListener('change', () => {
    const v = historySel.value; if (v) { input.value = v; searchByCity(v); }
  });

  geoBtn.addEventListener('click', () => {
    if (!navigator.geolocation) { render(feedback, `<span class="error">Geolocalização não suportada.</span>`); return; }
    showLoading();
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      await searchByCoords(latitude, longitude, { name: 'Minha localização' });
    }, (err) => {
      console.error(err);
      render(feedback, `<span class="error">Não foi possível obter localização.</span>`);
    }, { enableHighAccuracy: true, timeout: 8000 });
  });

  // Inicialização: última cidade e histórico
  const last = getLastCity();
  if (last) { input.value = last; searchByCity(last); }
  else {
    const defaults = ['São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Curitiba', 'Recife', 'Porto Alegre', 'Goiânia'];
    const rand = defaults[Math.floor(Math.random() * defaults.length)];
    input.value = rand;
    searchByCity(rand);
  }
  syncHistorySelect();
}

import { formatTemperatureC, formatWindKmh, formatLatLon } from '../utils/formatters.js';
import { iconSvgFromCode } from './icons.js';

export function loadingCard() {
  return `<div class="card">
    <div class="skeleton" style="width: 60%; height: 20px; margin-bottom: 12px;"></div>
    <div class="skeleton" style="width: 40%;"></div>
  </div>`;
}

export function errorMessage(msg) {
  return `<div class="card error">${msg} <button class="btn secondary" onclick="location.reload()">Tentar novamente</button></div>`;
}

export function heroTemplate(place, coords, current, theme) {
  const location = [place.name, place.admin1, place.country].filter(Boolean).join(', ');
  const bg = themeToGradient(theme, current.weathercode);
  // Gera valores aleatórios para posicionamento das estrelas
  const x = Math.random().toFixed(2);
  const y = Math.random().toFixed(2);
  return `<div class="hero" style="--hero-bg:${bg}">
    <div class="hero-starfield" data-theme="${theme}" style="--x:${x}; --y:${y}"></div>
    <h2 class="title">${location}</h2>
    <p class="subtitle small">${formatLatLon(coords.latitude, coords.longitude)}</p>
    <div class="current">
      <div class="temp">${formatTemperatureC(current.temperature)}</div>
      <div class="icon-svg">${iconSvgFromCode(current.weathercode, theme)}</div>
    </div>
    <div class="meta">
      <div class="chip">Sensação: <strong>${formatTemperatureC(current.apparentTemperature)}</strong></div>
      <div class="chip">Umidade: <strong>${current.humidity ?? '—'}%</strong></div>
      <div class="chip">Vento: <strong>${formatWindKmh(current.windspeed)}</strong></div>
    </div>
  </div>`;
}

export function themeToGradient(theme, code) {
  // Se for noite, retorna um gradiente escuro baseado no clima
  if (theme === 'night') {
    // Mesmo à noite, podemos ter variações sutis baseadas no clima
    if ([95, 96, 99].includes(code)) return 'linear-gradient(180deg, #020617, #1e1b4b)'; // Noite com trovoada
    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'linear-gradient(180deg, #0f172a, #1e3a8a)'; // Noite com chuva
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'linear-gradient(180deg, #0f172a, #334155)'; // Noite com neve
    return 'linear-gradient(180deg, #0f172a, #1e293b)'; // Noite padrão
  }
  
  // Códigos de clima agrupados por tipo
  const isLightRain = [51, 53, 56, 61, 80].includes(code); // Garoa leve, chuva fraca
  const isModerateRain = [55, 57, 63, 66, 81].includes(code); // Garoa intensa, chuva moderada
  const isHeavyRain = [65, 67, 82].includes(code); // Chuva forte
  const isSnow = [71, 73, 75, 77, 85, 86].includes(code); // Neve
  const isThunderstorm = [95, 96, 99].includes(code); // Trovoada
  const isFog = [45, 48].includes(code); // Nevoeiro
  const isPartlyCloudy = [2].includes(code); // Parcialmente nublado
  const isCloudy = [3].includes(code); // Nublado
  const isClear = [0, 1].includes(code); // Céu limpo, principalmente limpo
  
  // Gradientes específicos para cada tipo de clima
  if (isThunderstorm) return 'linear-gradient(180deg, #1e293b, #4338ca)'; // Azul escuro para trovoada
  if (isHeavyRain) return 'linear-gradient(180deg, #1e40af, #0ea5e9)'; // Azul mais escuro para chuva forte
  if (isModerateRain) return 'linear-gradient(180deg, #2563eb, #38bdf8)'; // Azul médio para chuva moderada
  if (isLightRain) return 'linear-gradient(180deg, #3b82f6, #7dd3fc)'; // Azul claro para chuva leve
  if (isSnow) return 'linear-gradient(180deg, #9ca3af, #e2e8f0)'; // Cinza claro para neve
  if (isFog) return 'linear-gradient(180deg, #94a3b8, #cbd5e1)'; // Cinza para nevoeiro
  if (isCloudy) return 'linear-gradient(180deg, #64748b, #cbd5e1)'; // Cinza médio para nublado
  if (isPartlyCloudy) return 'linear-gradient(180deg, #0ea5e9, #93c5fd)'; // Azul para parcialmente nublado
  // Gradientes quentes para dias ensolarados
  if (isClear) {
    // Código 0 é céu completamente limpo - tons mais quentes/alaranjados
    if (code === 0) return 'linear-gradient(180deg, #f59e0b, #fbbf24)'; // Laranja/amarelo para céu limpo
    // Código 1 é principalmente limpo - tons mais azulados mas ainda quentes
    return 'linear-gradient(180deg, #0284c7, #38bdf8)'; // Azul brilhante para céu principalmente limpo
  }
  
  // Gradiente padrão caso nenhum dos códigos acima seja correspondido
  return 'linear-gradient(180deg, #60a5fa, #38bdf8)';
}

// Função para obter a URL da imagem de fundo baseada no tema e código do clima
export function getBackgroundImage(theme, code) {
  // Definindo as variáveis de clima para uso na função
  const isLightRain = [51, 53, 56, 61, 80].includes(code); // Garoa leve, chuva fraca
  const isModerateRain = [55, 57, 63, 66, 81].includes(code); // Garoa intensa, chuva moderada
  const isHeavyRain = [65, 67, 82].includes(code); // Chuva forte
  const isSnow = [71, 73, 75, 77, 85, 86].includes(code); // Neve
  const isThunderstorm = [95, 96, 99].includes(code); // Trovoada
  const isPartlyCloudy = [2].includes(code); // Parcialmente nublado

  // Imagens de fundo para diferentes condições climáticas
  if (theme === 'night') {
    return 'https://i.pinimg.com/736x/2a/52/a3/2a52a39806e84a502db951cf9e0488d5.jpg';
  }
  
  // Dias ensolarados
  if ([0, 1].includes(code)) {
    return 'https://media.istockphoto.com/id/491701259/pt/foto/c%C3%A9u-azul-com-sol.jpg?s=612x612&w=0&k=20&c=RCRVeEg12zAf5zt_-gIjjJyiadxuP0-ulBEMT3ggaxM=';
  }
  
  // Dias com neve
  if (isSnow) {
    return 'https://previews.123rf.com/images/olgatimofeyeva/olgatimofeyeva2101/olgatimofeyeva210100038/162552894-scenery-winter-cold-day-in-a-white-snowy-field-there-are-single-relict-pines-blue-sky-above.jpg';
  }
  
  // Dias nublados
  if ([2, 3, 45, 48].includes(code) || isPartlyCloudy) {
    return 'https://fontecerta.com/wp-content/uploads/2017/12/nublado.jpg';
  }
  
  // Dias com trovoada
  if (isThunderstorm) {
    return 'https://imagens-cdn.canalrural.com.br/2024/03/previsao-do-tempo-chuvas-temporal-chuva-inmet-clima.jpg';
  }
  
  // Dias com chuva (leve, moderada ou forte)
  if (isLightRain || isModerateRain || isHeavyRain) {
    return 'https://images.unsplash.com/photo-1532280559594-e64bc3b12f8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170';
  }
  
  // Padrão para outros casos
  return 'https://media.istockphoto.com/id/491701259/pt/foto/c%C3%A9u-azul-com-sol.jpg?s=612x612&w=0&k=20&c=RCRVeEg12zAf5zt_-gIjjJyiadxuP0-ulBEMT3ggaxM=';
}

export function detailsTemplate(current, daily0) {
  return `<div class="grid cols-2 details-grid"></div>`;
}

export function hourlyTemplate(items) {
  return items.map(it => {
    const hour = new Date(it.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const hourNum = new Date(it.time).getHours();
    const theme = hourNum < 6 || hourNum >= 18 ? 'night' : 'day';
    const bgImage = getBackgroundImage(theme, it.weathercode);
    
    return `<div class="card center fade-in" style="background-image: url('${bgImage}'); background-size: cover; background-position: center; color: ${theme === 'night' ? 'white' : '#0f172a'}; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">
      <div class="small meta" style="font-weight: bold;">${hour}</div>
      <div class="icon-svg" style="margin:8px auto;">${iconSvgFromCode(it.weathercode)}</div>
      <div style="font-weight:600;">${formatTemperatureC(it.temp)}</div>
    </div>`;
  }).join('');
}

export function dailyTemplate(items) {
  return items.map(it => {
    const day = new Date(it.date).toLocaleDateString([], { weekday: 'short', day: '2-digit' });
    const theme = new Date(it.date).getHours() < 6 || new Date(it.date).getHours() >= 18 ? 'night' : 'day';
    const bgImage = getBackgroundImage(theme, it.weathercode);
    const precipText = it.precipitation > 0 ? `${it.precipitation.toFixed(1)}mm` : 'Sem chuva';
    
    return `<div class="card center fade-in" style="background-image: url('${bgImage}'); background-size: cover; background-position: center; color: ${theme === 'night' ? 'white' : '#0f172a'}; text-shadow: 0 1px 2px rgba(0,0,0,0.5);">
      <div class="small meta" style="font-weight: bold;">${day}</div>
      <div class="icon-svg" style="margin:8px auto;">${iconSvgFromCode(it.weathercode)}</div>
      <div class="small meta">Min/Max</div>
      <div style="font-weight:600;">${formatTemperatureC(it.tmin)} / ${formatTemperatureC(it.tmax)}</div>
      <div class="small meta">Chuva</div>
      <div style="font-weight:600;">${precipText}</div>
    </div>`;
  }).join('');
}

function formatTime(iso) {
  if (!iso) return '—';
  try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch { return '—'; }
}

// Ícones SVG com animações suaves para diferentes condições
// Retorna SVG inline como string

export function iconSvgFromCode(code, theme = 'day') {
  if (code == null) return cloud();
  if ([0, 1].includes(code)) return theme === 'night' ? moon() : sun();
  if ([2, 3, 45, 48].includes(code)) return cloud();
  if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)) return rain();
  if ([95,96,99].includes(code)) return thunder();
  return cloud();
}

function sun() {
  return `
  <svg class="wicon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <defs>
      <radialGradient id="gSun" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="60%" stop-color="#f59e0b"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </radialGradient>
    </defs>
    <g class="spin-slow" style="transform-origin: 32px 32px;">
      <circle cx="32" cy="32" r="14" fill="url(#gSun)"/>
      ${Array.from({length:8}).map((_,i)=>{
        const angle = (i*45)*Math.PI/180; const x1=32+20*Math.cos(angle), y1=32+20*Math.sin(angle), x2=32+26*Math.cos(angle), y2=32+26*Math.sin(angle);
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`;
      }).join('')}
    </g>
  </svg>`;
}

function moon() {
  return `
  <svg class="wicon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <defs>
      <radialGradient id="gMoon" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="70%" stop-color="#94a3b8"/>
      </radialGradient>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <g filter="url(#glow)">
      <circle cx="28" cy="28" r="14" fill="url(#gMoon)"/>
      <circle cx="38" cy="28" r="14" fill="#0f172a"/>
    </g>
    ${Array.from({length:3}).map((_,i)=>`<circle cx="${20+i*6}" cy="${18+i*5}" r="1.6" fill="#cbd5e1"/>`).join('')}
  </svg>`;
}

function cloud() {
  // Nuvem com camadas e paralaxe sutil
  return `
  <svg class="wicon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <defs>
      <linearGradient id="gCloud1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f1f5f9"/>
        <stop offset="100%" stop-color="#cbd5e1"/>
      </linearGradient>
      <linearGradient id="gCloud2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
    </defs>
    <g>
      <g class="parallax slow" fill="url(#gCloud1)">
        <ellipse cx="24" cy="34" rx="14" ry="9"/>
        <ellipse cx="40" cy="34" rx="16" ry="10"/>
        <ellipse cx="32" cy="30" rx="10" ry="7"/>
      </g>
      <g class="parallax fast" fill="url(#gCloud2)" opacity="0.9">
        <ellipse cx="28" cy="38" rx="12" ry="7"/>
        <ellipse cx="44" cy="36" rx="12" ry="8"/>
      </g>
    </g>
  </svg>`;
}

function rain() {
  // Nuvem camadas + gotas animadas com fase diferente
  return `
  <svg class="wicon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <defs>
      <linearGradient id="gCloud1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
    </defs>
    <g fill="url(#gCloud1)">
      <ellipse cx="24" cy="26" rx="14" ry="9"/>
      <ellipse cx="40" cy="26" rx="16" ry="10"/>
      <ellipse cx="32" cy="22" rx="10" ry="7"/>
    </g>
    <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round">
      <line class="rain-drop d1" x1="22" y1="40" x2="22" y2="48"/>
      <line class="rain-drop d2" x1="32" y1="40" x2="32" y2="50"/>
      <line class="rain-drop d3" x1="42" y1="40" x2="42" y2="48"/>
    </g>
  </svg>`;
}

function thunder() {
  // Nuvem + raio com brilho pulsante
  return `
  <svg class="wicon" viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
    <defs>
      <linearGradient id="gCloud1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
    </defs>
    <g fill="url(#gCloud1)">
      <ellipse cx="24" cy="26" rx="14" ry="9"/>
      <ellipse cx="40" cy="26" rx="16" ry="10"/>
      <ellipse cx="32" cy="22" rx="10" ry="7"/>
    </g>
    <g class="bolt">
      <polygon points="30,34 26,48 34,48 30,60 42,44 34,44 38,34" fill="#fbbf24"/>
    </g>
  </svg>`;
}

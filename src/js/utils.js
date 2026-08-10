export function getCarSvgPlaceholder(car) {
  const brand = car?.brand || 'WorldOfCar';
  const model = car?.model || 'Automotive Spec';
  const year = car?.productionStart || '';
  const hp = car?.horsepower ? `${car.horsepower} HP` : 'WOC';
  const body = car?.bodyType || 'Coupe';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="100%" height="100%">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#171C24" />
        <stop offset="50%" stop-color="#11151C" />
        <stop offset="100%" stop-color="#07090D" />
      </linearGradient>
      <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#E63946" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#C52A36" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="carBody" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#F5F7FA" stop-opacity="0.9" />
        <stop offset="50%" stop-color="#B8C1CC" stop-opacity="0.7" />
        <stop offset="100%" stop-color="#6C7787" stop-opacity="0.4" />
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(184,193,204,0.04)" stroke-width="1"/>
      </pattern>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="10" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    <rect width="800" height="450" fill="url(#bgGrad)" />
    <rect width="800" height="450" fill="url(#grid)" />

    <path d="M-100,320 Q400,380 900,320" fill="none" stroke="url(#redGrad)" stroke-width="3" filter="url(#glow)" />
    
    <g transform="translate(100, 70)" opacity="0.85">
      <ellipse cx="300" cy="250" rx="280" ry="20" fill="rgba(0,0,0,0.6)" filter="url(#glow)" />
      
      <path d="M 50,220 C 100,210 140,160 210,135 C 280,110 380,110 440,140 C 490,165 530,200 560,220 Z" fill="none" stroke="url(#carBody)" stroke-width="4" stroke-linecap="round" />
      <path d="M 30,225 L 570,225" stroke="rgba(230,57,70,0.6)" stroke-width="2" stroke-dasharray="10 5" />
      
      <circle cx="45" cy="223" r="5" fill="#E63946" filter="url(#glow)" />
      <circle cx="555" cy="223" r="7" fill="#F5F7FA" filter="url(#glow)" />
      <path d="M555,223 L 600,223" stroke="rgba(255,255,255,0.4)" stroke-width="3" stroke-linecap="round" />
      
      <circle cx="150" cy="230" r="32" fill="#07090D" stroke="#B8C1CC" stroke-width="4" />
      <circle cx="150" cy="230" r="14" fill="#E63946" />
      <circle cx="450" cy="230" r="32" fill="#07090D" stroke="#B8C1CC" stroke-width="4" />
      <circle cx="450" cy="230" r="14" fill="#E63946" />
    </g>

    <text x="50%" y="80" text-anchor="middle" fill="rgba(245,247,250,0.06)" font-family="Bebas Neue, sans-serif" font-size="110" letter-spacing="8">${brand.toUpperCase()}</text>
    
    <g transform="translate(45, 385)">
      <rect x="0" y="-30" width="130" height="26" rx="4" fill="rgba(230,57,70,0.2)" stroke="rgba(230,57,70,0.5)" stroke-width="1" />
      <text x="65" y="-12" text-anchor="middle" fill="#E63946" font-family="Inter, sans-serif" font-size="12" font-weight="700" letter-spacing="1">${body.toUpperCase()} • ${year}</text>
      
      <text x="0" y="25" fill="#F5F7FA" font-family="Bebas Neue, sans-serif" font-size="34" letter-spacing="1.5">${model.toUpperCase()}</text>
    </g>

    <g transform="translate(680, 375)">
      <circle cx="30" cy="20" r="32" fill="#171C24" stroke="rgba(184,193,204,0.3)" stroke-width="2" />
      <text x="30" y="18" text-anchor="middle" fill="#F5F7FA" font-family="Bebas Neue, sans-serif" font-size="18">${hp}</text>
      <text x="30" y="32" text-anchor="middle" fill="#9AA4B2" font-family="Inter, sans-serif" font-size="9" font-weight="600">SPEC</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const isDanger = type === 'danger';
  const isSuccess = type === 'success';

  toast.className = `toast-enter pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-lg border shadow-xl backdrop-blur-md transition-all text-sm font-medium ${
    isDanger 
      ? 'bg-red-950/90 border-red-500/50 text-red-200' 
      : isSuccess 
      ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200' 
      : 'bg-slate-900/90 border-slate-700/80 text-slate-100'
  }`;

  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${isDanger ? 'bg-red-500' : isSuccess ? 'bg-emerald-400' : 'bg-red-500'} animate-ping"></span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove('toast-enter');
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

export function getUrlParam(key) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(key);
}

export function debounce(func, wait = 250) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

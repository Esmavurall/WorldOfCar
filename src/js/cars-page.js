import { CARS } from '../data/cars.js';
import { BRANDS } from '../data/brands.js';
import { COUNTRIES } from '../data/countries.js';
import { filterCars } from './filters.js';
import { getCarSvgPlaceholder, debounce } from './utils.js';
import { isFavorite, toggleFavorite, updateHeartButtonUI } from './favorites.js';
import { initLucideIcons } from './main.js';

let currentLayout = 'grid';
let activeCriteria = {
  search: '',
  brand: 'all',
  country: 'all',
  bodyType: 'all',
  fuelType: 'all',
  transmission: 'all',
  era: 'all',
  yearMin: 1886,
  yearMax: 2026,
  hpMin: 0,
  hpMax: 2000,
  sort: 'year-desc'
};

document.addEventListener('DOMContentLoaded', () => {
  const catalogContainer = document.getElementById('cars-catalog-grid');
  if (!catalogContainer) return;

  populateFilterOptions();
  bindFilterEvents();
  renderCatalog();

  window.addEventListener('woc_favorites_updated', () => {
    updateAllFavoriteButtons();
  });
});

function populateFilterOptions() {
  const brandSelect = document.getElementById('filter-brand');
  const countrySelect = document.getElementById('filter-country');

  if (brandSelect) {
    BRANDS.sort((a, b) => a.name.localeCompare(b.name)).forEach(brand => {
      const opt = document.createElement('option');
      opt.value = brand.name;
      opt.textContent = brand.name;
      brandSelect.appendChild(opt);
    });
  }

  if (countrySelect) {
    COUNTRIES.sort((a, b) => a.name.localeCompare(b.name)).forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.name;
      opt.textContent = `${c.flag} ${c.name}`;
      countrySelect.appendChild(opt);
    });
  }
}

function bindFilterEvents() {
  const searchInput = document.getElementById('catalog-search-input');
  const brandSelect = document.getElementById('filter-brand');
  const countrySelect = document.getElementById('filter-country');
  const bodySelect = document.getElementById('filter-body-type');
  const fuelSelect = document.getElementById('filter-fuel-type');
  const eraSelect = document.getElementById('filter-era');
  const sortSelect = document.getElementById('catalog-sort-select');

  const yearMinInput = document.getElementById('filter-year-min');
  const yearMaxInput = document.getElementById('filter-year-max');
  const hpMinInput = document.getElementById('filter-hp-min');
  const hpMaxInput = document.getElementById('filter-hp-max');

  const clearBtn = document.getElementById('clear-filters-btn');
  const gridViewBtn = document.getElementById('view-grid-btn');
  const listViewBtn = document.getElementById('view-list-btn');

  const mobileFilterOpenBtn = document.getElementById('mobile-filter-open');
  const mobileFilterCloseBtn = document.getElementById('mobile-filter-close');
  const filterDrawer = document.getElementById('filter-drawer');

  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      activeCriteria.search = e.target.value;
      renderCatalog();
    }, 200));
  }

  if (brandSelect) brandSelect.addEventListener('change', (e) => { activeCriteria.brand = e.target.value; renderCatalog(); });
  if (countrySelect) countrySelect.addEventListener('change', (e) => { activeCriteria.country = e.target.value; renderCatalog(); });
  if (bodySelect) bodySelect.addEventListener('change', (e) => { activeCriteria.bodyType = e.target.value; renderCatalog(); });
  if (fuelSelect) fuelSelect.addEventListener('change', (e) => { activeCriteria.fuelType = e.target.value; renderCatalog(); });
  if (eraSelect) eraSelect.addEventListener('change', (e) => { activeCriteria.era = e.target.value; renderCatalog(); });
  if (sortSelect) sortSelect.addEventListener('change', (e) => { activeCriteria.sort = e.target.value; renderCatalog(); });

  if (yearMinInput) yearMinInput.addEventListener('change', (e) => { activeCriteria.yearMin = e.target.value; renderCatalog(); });
  if (yearMaxInput) yearMaxInput.addEventListener('change', (e) => { activeCriteria.yearMax = e.target.value; renderCatalog(); });
  if (hpMinInput) hpMinInput.addEventListener('change', (e) => { activeCriteria.hpMin = e.target.value; renderCatalog(); });
  if (hpMaxInput) hpMaxInput.addEventListener('change', (e) => { activeCriteria.hpMax = e.target.value; renderCatalog(); });

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      currentLayout = 'grid';
      gridViewBtn.classList.add('bg-red-600', 'text-white');
      gridViewBtn.classList.remove('bg-slate-800', 'text-slate-400');
      listViewBtn.classList.remove('bg-red-600', 'text-white');
      listViewBtn.classList.add('bg-slate-800', 'text-slate-400');
      renderCatalog();
    });

    listViewBtn.addEventListener('click', () => {
      currentLayout = 'list';
      listViewBtn.classList.add('bg-red-600', 'text-white');
      listViewBtn.classList.remove('bg-slate-800', 'text-slate-400');
      gridViewBtn.classList.remove('bg-red-600', 'text-white');
      gridViewBtn.classList.add('bg-slate-800', 'text-slate-400');
      renderCatalog();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeCriteria = {
        search: '',
        brand: 'all',
        country: 'all',
        bodyType: 'all',
        fuelType: 'all',
        transmission: 'all',
        era: 'all',
        yearMin: 1886,
        yearMax: 2026,
        hpMin: 0,
        hpMax: 2000,
        sort: 'year-desc'
      };

      if (searchInput) searchInput.value = '';
      if (brandSelect) brandSelect.value = 'all';
      if (countrySelect) countrySelect.value = 'all';
      if (bodySelect) bodySelect.value = 'all';
      if (fuelSelect) fuelSelect.value = 'all';
      if (eraSelect) eraSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'year-desc';

      if (yearMinInput) yearMinInput.value = '';
      if (yearMaxInput) yearMaxInput.value = '';
      if (hpMinInput) hpMinInput.value = '';
      if (hpMaxInput) hpMaxInput.value = '';

      renderCatalog();
    });
  }

  if (mobileFilterOpenBtn && filterDrawer) {
    mobileFilterOpenBtn.addEventListener('click', () => {
      filterDrawer.classList.remove('-translate-x-full');
    });
  }
  if (mobileFilterCloseBtn && filterDrawer) {
    mobileFilterCloseBtn.addEventListener('click', () => {
      filterDrawer.classList.add('-translate-x-full');
    });
  }
}

function renderCatalog() {
  const container = document.getElementById('cars-catalog-grid');
  const countBadge = document.getElementById('catalog-results-count');
  if (!container) return;

  const filtered = filterCars(CARS, activeCriteria);

  if (countBadge) {
    countBadge.textContent = `${filtered.length} Otomobil`;
  }

  if (filtered.length === 0) {
    container.className = 'w-full py-16 text-center';
    container.innerHTML = `
      <div class="max-w-md mx-auto p-8 rounded-2xl bg-slate-900/80 border border-slate-800 metallic-card">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-950/60 border border-red-500/30 flex items-center justify-center text-red-500 text-2xl font-bold">
          !
        </div>
        <h3 class="text-2xl font-heading font-bold text-slate-100 mb-2">Eşleşen Otomobil Bulunamadı</h3>
        <p class="text-sm text-slate-400 mb-6">Seçtiğiniz filtre kombinasyonuna uygun araç bulunmuyor. Filtreleri temizleyerek tekrar deneyebilirsiniz.</p>
        <button id="empty-state-clear-btn" class="px-6 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all shadow-lg red-glow">
          Filtreleri Temizle
        </button>
      </div>
    `;

    document.getElementById('empty-state-clear-btn')?.addEventListener('click', () => {
      document.getElementById('clear-filters-btn')?.click();
    });
    return;
  }

  if (currentLayout === 'grid') {
    container.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
    container.innerHTML = filtered.map(car => createGridCardHtml(car)).join('');
  } else {
    container.className = 'flex flex-col gap-4';
    container.innerHTML = filtered.map(car => createListCardHtml(car)).join('');
  }

  container.querySelectorAll('.fav-toggle-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const carId = btn.getAttribute('data-id');
      const carName = btn.getAttribute('data-name');
      const newFavState = toggleFavorite(carId, carName);
      updateHeartButtonUI(btn, newFavState);
    });
  });

  initLucideIcons();
}

function createGridCardHtml(car) {
  const fav = isFavorite(car.id);
  const imgSrc = car.image || getCarSvgPlaceholder(car);
  const hpText = car.horsepower ? `${car.horsepower} HP` : 'EV';
  const accelText = car.acceleration ? `${car.acceleration}s (0-100)` : '-';

  return `
    <div class="metallic-card rounded-2xl overflow-hidden flex flex-col group relative">
      <div class="relative h-52 bg-slate-900 overflow-hidden">
        <img src="${imgSrc}" alt="${car.fullName}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onerror="this.onerror=null;this.src=window.getSvgPlaceholder ? window.getSvgPlaceholder({brand:'${car.brand}', model:'${car.model}', productionStart:${car.productionStart}, horsepower:${car.horsepower || 0}, bodyType:'${car.bodyType}'}) : '';" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#171C24] via-transparent to-black/40"></div>
        
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-slate-200 flex items-center gap-1.5">
          <span>${car.country}</span>
        </span>

        <button data-id="${car.id}" data-name="${car.fullName}" class="fav-toggle-btn absolute top-3 right-3 p-2 rounded-full bg-slate-950/80 hover:bg-red-950 border border-slate-700/60 transition-all ${fav ? 'text-red-500' : 'text-slate-400'}" aria-label="Favoriye Ekle">
          <svg class="w-5 h-5 fav-icon" fill="${fav ? '#E63946' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <span class="absolute bottom-3 left-3 px-2.5 py-0.5 rounded bg-red-950/90 border border-red-500/40 text-red-400 font-heading text-xs uppercase tracking-wider">
          ${car.bodyType}
        </span>
      </div>

      <div class="p-5 flex flex-col flex-grow">
        <div class="flex items-baseline justify-between mb-1">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">${car.brand}</span>
          <span class="text-xs font-semibold text-slate-500">${car.productionStart} ${car.productionEnd ? '- ' + car.productionEnd : ''}</span>
        </div>

        <h3 class="text-xl font-heading font-bold text-slate-100 group-hover:text-red-400 transition-colors line-clamp-1 mb-2">
          ${car.fullName}
        </h3>

        <p class="text-xs text-slate-400 line-clamp-2 mb-4 flex-grow">
          ${car.shortDescription}
        </p>

        <div class="grid grid-cols-3 gap-2 py-3 px-3 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-4 text-center">
          <div>
            <p class="text-[10px] text-slate-500 uppercase font-semibold">GÜÇ</p>
            <p class="text-xs font-bold text-slate-200 mt-0.5">${hpText}</p>
          </div>
          <div class="border-x border-slate-800">
            <p class="text-[10px] text-slate-500 uppercase font-semibold">0-100</p>
            <p class="text-xs font-bold text-slate-200 mt-0.5">${accelText}</p>
          </div>
          <div>
            <p class="text-[10px] text-slate-500 uppercase font-semibold">YAKIT</p>
            <p class="text-xs font-bold text-slate-200 mt-0.5">${car.fuelType}</p>
          </div>
        </div>

        <a href="car-detail.html?id=${car.id}" class="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white text-xs font-bold text-center uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg">
          <span>Otomobili İncele</span>
          <span>&rarr;</span>
        </a>
      </div>
    </div>
  `;
}

function createListCardHtml(car) {
  const fav = isFavorite(car.id);
  const imgSrc = car.image || getCarSvgPlaceholder(car);
  const hpText = car.horsepower ? `${car.horsepower} HP` : 'EV';

  return `
    <div class="metallic-card rounded-2xl overflow-hidden p-4 flex flex-col md:flex-row items-center gap-6 group">
      <div class="w-full md:w-64 h-40 bg-slate-900 rounded-xl overflow-hidden flex-shrink-0 relative">
        <img src="${imgSrc}" alt="${car.fullName}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" onerror="this.onerror=null;this.src=window.getSvgPlaceholder ? window.getSvgPlaceholder({brand:'${car.brand}', model:'${car.model}', productionStart:${car.productionStart}, horsepower:${car.horsepower || 0}, bodyType:'${car.bodyType}'}) : '';" />
        <span class="absolute top-2 left-2 px-2.5 py-0.5 rounded bg-red-950/90 border border-red-500/40 text-red-400 font-heading text-xs uppercase tracking-wider">
          ${car.bodyType}
        </span>
      </div>

      <div class="flex-grow min-w-0 w-full">
        <div class="flex items-center justify-between gap-4 mb-1">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-red-500 uppercase tracking-wider">${car.brand}</span>
            <span class="text-xs text-slate-500">• ${car.country} • ${car.productionStart}</span>
          </div>
          
          <button data-id="${car.id}" data-name="${car.fullName}" class="fav-toggle-btn p-2 rounded-full bg-slate-900 hover:bg-red-950 border border-slate-800 transition-all ${fav ? 'text-red-500' : 'text-slate-400'}">
            <svg class="w-5 h-5 fav-icon" fill="${fav ? '#E63946' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        <h3 class="text-2xl font-heading font-bold text-slate-100 group-hover:text-red-400 transition-colors mb-2">
          ${car.fullName}
        </h3>

        <p class="text-xs text-slate-400 line-clamp-2 mb-4">
          ${car.shortDescription}
        </p>

        <div class="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-300">
          <span class="px-3 py-1 rounded bg-slate-900 border border-slate-800">Güç: ${hpText}</span>
          <span class="px-3 py-1 rounded bg-slate-900 border border-slate-800">0-100: ${car.acceleration ? car.acceleration + 's' : '-'}</span>
          <span class="px-3 py-1 rounded bg-slate-900 border border-slate-800">Son Hız: ${car.topSpeed ? car.topSpeed + ' km/s' : '-'}</span>
          <span class="px-3 py-1 rounded bg-slate-900 border border-slate-800">Yakıt: ${car.fuelType}</span>
        </div>
      </div>

      <div class="w-full md:w-auto flex-shrink-0">
        <a href="car-detail.html?id=${car.id}" class="w-full md:w-auto px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all red-glow">
          <span>İncele</span>
          <span>&rarr;</span>
        </a>
      </div>
    </div>
  `;
}

function updateAllFavoriteButtons() {
  document.querySelectorAll('.fav-toggle-btn').forEach(btn => {
    const id = btn.getAttribute('data-id');
    updateHeartButtonUI(btn, isFavorite(id));
  });
}

import { CARS } from '../data/cars.js';
import { getFavorites, toggleFavorite } from './favorites.js';
import { getCarSvgPlaceholder } from './utils.js';
import { initLucideIcons } from './main.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('favorites-grid');
  if (!container) return;

  renderFavoritesPage(container);

  window.addEventListener('woc_favorites_updated', () => {
    renderFavoritesPage(container);
  });
});

function renderFavoritesPage(container) {
  const favoriteIds = getFavorites();
  const favoriteCars = CARS.filter(car => favoriteIds.includes(car.id));

  const countBadge = document.getElementById('favorites-count');
  if (countBadge) {
    countBadge.textContent = `${favoriteCars.length} Favori Otomobil`;
  }

  if (favoriteCars.length === 0) {
    container.className = 'w-full py-16 text-center';
    container.innerHTML = `
      <div class="max-w-md mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-800 metallic-card">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 text-2xl">
          &hearts;
        </div>
        <h3 class="text-2xl font-heading font-bold text-slate-100 mb-2">Favori Otomobiliniz Bulunmuyor</h3>
        <p class="text-sm text-slate-400 mb-6 leading-relaxed">
          Kataloğumuzdaki araçları gezerken kalp ikonuna tıklayarak beğendiğiniz otomobilleri buraya ekleyebilirsiniz.
        </p>
        <a href="cars.html" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg red-glow">
          <span>Arabaları Keşfet &rarr;</span>
        </a>
      </div>
    `;
    return;
  }

  container.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
  container.innerHTML = favoriteCars.map(car => `
    <div class="metallic-card rounded-2xl overflow-hidden flex flex-col group relative">
      <div class="relative h-52 bg-slate-900 overflow-hidden">
        <img src="${car.image || getCarSvgPlaceholder(car)}" alt="${car.fullName}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.onerror=null;this.src=window.getSvgPlaceholder ? window.getSvgPlaceholder({brand:'${car.brand}', model:'${car.model}', productionStart:${car.productionStart}, horsepower:${car.horsepower || 0}, bodyType:'${car.bodyType}'}) : '';" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#171C24] via-transparent to-black/40"></div>
        
        <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-slate-200">
          ${car.country}
        </span>

        <button data-id="${car.id}" data-name="${car.fullName}" class="remove-fav-btn absolute top-3 right-3 p-2 rounded-full bg-red-950 hover:bg-red-900 border border-red-500/50 text-red-400 transition-all" title="Favorilerden Çıkar">
          <svg class="w-5 h-5" fill="#E63946" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>

        <span class="absolute bottom-3 left-3 px-2.5 py-0.5 rounded bg-red-950/90 border border-red-500/40 text-red-400 font-heading text-xs uppercase tracking-wider">
          ${car.bodyType}
        </span>
      </div>

      <div class="p-5 flex flex-col flex-grow">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">${car.brand}</span>
        <h3 class="text-xl font-heading font-bold text-slate-100 group-hover:text-red-400 transition-colors line-clamp-1 mb-2">
          ${car.fullName}
        </h3>
        <p class="text-xs text-slate-400 line-clamp-2 mb-4 flex-grow">
          ${car.shortDescription}
        </p>

        <a href="car-detail.html?id=${car.id}" class="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-200 hover:text-white text-xs font-bold text-center uppercase tracking-wider transition-all flex items-center justify-center gap-2">
          <span>İncele</span>
          <span>&rarr;</span>
        </a>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.remove-fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const carId = btn.getAttribute('data-id');
      const carName = btn.getAttribute('data-name');
      toggleFavorite(carId, carName);
      renderFavoritesPage(container);
    });
  });

  initLucideIcons();
}

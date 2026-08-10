import { ERAS } from '../data/history.js';
import { CARS } from '../data/cars.js';
import { getCarSvgPlaceholder } from './utils.js';
import { initLucideIcons } from './main.js';

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('history-eras-list');
  if (!container) return;

  renderHistoryPage(container);
  initLucideIcons();
});

function renderHistoryPage(container) {
  container.innerHTML = ERAS.map((era, index) => {
    const eraCars = CARS.filter(c => era.featuredModels.some(modelName => c.fullName.includes(modelName) || c.model.includes(modelName))).slice(0, 2);

    return `
      <div class="relative pl-8 md:pl-12 pb-16 border-l-2 border-slate-800 last:border-l-0 group">
        <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-red-500 group-hover:scale-125 group-hover:bg-red-500 transition-all red-glow"></div>

        <div class="metallic-card rounded-2xl p-6 md:p-8">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full bg-red-950/80 border border-red-500/30 text-red-400 font-heading text-sm font-bold tracking-wider">
              ${era.years}
            </span>
            <span class="text-xs text-slate-500 font-semibold uppercase tracking-widest">Otomotiv Tarihi DÖNEM #${index + 1}</span>
          </div>

          <h2 class="text-3xl font-heading font-bold text-slate-100 mb-2">
            ${era.title}
          </h2>

          <p class="text-sm font-medium text-slate-400 mb-4 italic">
            "${era.subtitle}"
          </p>

          <p class="text-sm text-slate-300 leading-relaxed mb-6">
            ${era.description}
          </p>

          <div class="mb-6">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">ÖNE ÇIKAN DÖNEM TEKNOLOJİLERİ</h4>
            <div class="flex flex-wrap gap-2">
              ${era.keyTechnologies.map(tech => `
                <span class="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 flex items-center gap-1.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                  ${tech}
                </span>
              `).join('')}
            </div>
          </div>

          ${eraCars.length > 0 ? `
          <div>
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">DÖNEMİN İKONİK MODELLERİ</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              ${eraCars.map(car => `
                <a href="car-detail.html?id=${car.id}" class="flex items-center gap-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-red-500/40 transition-all group/car">
                  <div class="w-20 h-14 rounded-lg bg-slate-950 overflow-hidden flex-shrink-0">
                    <img src="${car.image || getCarSvgPlaceholder(car)}" alt="${car.fullName}" class="w-full h-full object-cover group-hover/car:scale-105 transition-transform" />
                  </div>
                  <div>
                    <h5 class="text-sm font-heading font-bold text-slate-100 group-hover/car:text-red-400 transition-colors line-clamp-1">${car.fullName}</h5>
                    <p class="text-xs text-slate-400">${car.productionStart} • ${car.country}</p>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

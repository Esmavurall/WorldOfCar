import { CARS } from '../data/cars.js';
import { getCarSvgPlaceholder, debounce } from './utils.js';
import { initTheme, toggleTheme } from './theme.js';
import { createIcons, icons } from 'lucide';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initGlobalSearchModal();
  initMobileMenu();
  initLucideIcons();
  updateFooterYear();
  initBackToTop();
});

function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('text-red-500', 'font-bold');
      link.classList.remove('text-slate-300');
    }
  });

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      toggleTheme();
    });
  }
}

function initGlobalSearchModal() {
  const openBtns = document.querySelectorAll('.search-modal-trigger');
  const modal = document.getElementById('global-search-modal');
  const closeBtn = document.getElementById('search-modal-close');
  const input = document.getElementById('global-search-input');
  const resultsContainer = document.getElementById('global-search-results');

  if (!modal) return;

  function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (input) {
      input.value = '';
      input.focus();
    }
    renderSearchResults('');
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  if (input) {
    input.addEventListener('input', debounce((e) => {
      renderSearchResults(e.target.value);
    }, 200));
  }

  function renderSearchResults(query) {
    if (!resultsContainer) return;

    const q = query.trim().toLowerCase();
    let matches = CARS;

    if (q !== '') {
      matches = CARS.filter(car => 
        car.fullName.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.model.toLowerCase().includes(q) ||
        car.country.toLowerCase().includes(q) ||
        car.bodyType.toLowerCase().includes(q)
      );
    }

    matches = matches.slice(0, 6);

    if (matches.length === 0) {
      resultsContainer.innerHTML = `
        <div class="text-center py-8 text-slate-400">
          <p class="text-base font-semibold">" ${query} " ile eşleşen otomobil bulunamadı.</p>
          <p class="text-xs text-slate-500 mt-1">Farklı bir marka, model veya gövde tipi deneyin.</p>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = matches.map(car => `
      <a href="car-detail.html?id=${car.id}" class="flex items-center gap-4 p-3 rounded-xl bg-slate-900/60 hover:bg-red-950/40 border border-slate-800 hover:border-red-500/40 transition-all group">
        <div class="w-16 h-12 rounded-lg bg-slate-800 overflow-hidden flex-shrink-0 border border-slate-700">
          <img src="${car.image || getCarSvgPlaceholder(car)}" alt="${car.fullName}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" />
        </div>
        <div class="flex-grow min-w-0">
          <h4 class="text-sm font-bold text-slate-100 group-hover:text-red-400 transition-colors truncate">${car.fullName}</h4>
          <p class="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
            <span>${car.country}</span> • 
            <span>${car.productionStart}</span> • 
            <span class="text-red-400 font-semibold">${car.horsepower ? car.horsepower + ' HP' : 'Elektrikli'}</span>
          </p>
        </div>
        <span class="text-xs text-slate-500 group-hover:text-red-400 font-semibold flex items-center gap-1">
          İncele &rarr;
        </span>
      </a>
    `).join('');
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-menu-drawer');
  const closeBtn = document.getElementById('mobile-menu-close');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.remove('translate-x-full');
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.add('translate-x-full');
    });
  }

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.add('translate-x-full');
    });
  });
}

export function initLucideIcons() {
  try {
    createIcons({ icons });
  } catch (e) {
  }
}

function updateFooterYear() {
  const el = document.getElementById('current-year');
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100', 'pointer-events-auto');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

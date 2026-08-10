import { showToast } from './utils.js';

const STORAGE_KEY = 'woc_favorite_cars';

export function getFavorites() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

export function isFavorite(id) {
  const favorites = getFavorites();
  return favorites.includes(id);
}

export function toggleFavorite(id, name = 'Otomobil') {
  let favorites = getFavorites();
  const exists = favorites.includes(id);
  
  if (exists) {
    favorites = favorites.filter(favId => favId !== id);
    showToast(`${name} favorilerden çıkarıldı.`, 'danger');
  } else {
    favorites.push(id);
    showToast(`${name} favorilere eklendi!`, 'success');
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    window.dispatchEvent(new CustomEvent('woc_favorites_updated', { detail: { favorites, id, isFav: !exists } }));
  } catch (e) {
  }

  return !exists;
}

export function updateHeartButtonUI(btn, isFav) {
  if (!btn) return;
  const icon = btn.querySelector('.fav-icon') || btn;
  if (isFav) {
    btn.classList.add('text-red-500', 'active-fav');
    btn.classList.remove('text-slate-400');
    if (icon.tagName.toLowerCase() === 'svg' || icon.querySelector('svg')) {
      btn.style.fill = '#E63946';
    }
  } else {
    btn.classList.remove('text-red-500', 'active-fav');
    btn.classList.add('text-slate-400');
    btn.style.fill = 'none';
  }
}

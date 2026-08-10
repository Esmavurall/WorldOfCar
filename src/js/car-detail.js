import { CARS } from '../data/cars.js';
import { getImageCredit } from '../data/imageCredits.js';
import { getUrlParam, getCarSvgPlaceholder, showToast } from './utils.js';
import { isFavorite, toggleFavorite, updateHeartButtonUI } from './favorites.js';
import { initLucideIcons } from './main.js';

document.addEventListener('DOMContentLoaded', () => {
  const detailContainer = document.getElementById('car-detail-container');
  if (!detailContainer) return;

  const carId = getUrlParam('id');
  if (!carId) {
    renderNotFoundScreen(detailContainer);
    return;
  }

  const carIndex = CARS.findIndex(c => c.id === carId);
  if (carIndex === -1) {
    renderNotFoundScreen(detailContainer);
    return;
  }

  const car = CARS[carIndex];
  const prevCar = CARS[(carIndex - 1 + CARS.length) % CARS.length];
  const nextCar = CARS[(carIndex + 1) % CARS.length];

  document.title = `${car.fullName} - WorldOfCar Otomobil Kataloğu`;

  renderCarDetail(detailContainer, car, prevCar, nextCar);
  bindDetailEvents(car);
  initLucideIcons();
});

function renderNotFoundScreen(container) {
  container.innerHTML = `
    <div class="min-h-[70vh] flex items-center justify-center py-20 px-4">
      <div class="max-w-lg w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 metallic-card text-center">
        <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-red-950/80 border border-red-500/40 flex items-center justify-center text-red-500 text-3xl font-heading font-bold">
          404
        </div>
        <h2 class="text-3xl font-heading font-bold text-slate-100 mb-3">Otomobil Bulunamadı</h2>
        <p class="text-sm text-slate-400 mb-8 leading-relaxed">
          Aradığınız araç kataloğumuzda mevcut değil veya kaldırılmış olabilir. Kataloğumuzdaki tüm araçları keşfetmek için aşağıdaki butona tıklayabilirsiniz.
        </p>
        <a href="cars.html" class="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm tracking-wider uppercase transition-all shadow-lg red-glow">
          <span>&larr; Kataloğa Dön</span>
        </a>
      </div>
    </div>
  `;
}

function renderCarDetail(container, car, prevCar, nextCar) {
  const fav = isFavorite(car.id);
  const credit = getImageCredit(car.id);
  const imgSrc = car.image || getCarSvgPlaceholder(car);
  const hpDisplay = car.horsepower ? `${car.horsepower} HP` : 'Elektrikli';
  const torqueDisplay = car.torque ? `${car.torque} Nm` : '-';
  const accelDisplay = car.acceleration ? `${car.acceleration} saniye` : '-';
  const topSpeedDisplay = car.topSpeed ? `${car.topSpeed} km/s` : '-';

  const similarCars = CARS.filter(c => c.id !== car.id && (c.brand === car.brand || c.bodyType === car.bodyType)).slice(0, 3);

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4 mb-8 pt-4">
      <a href="cars.html" class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-red-400 transition-colors">
        <span>&larr; Tüm Arabalara Dön</span>
      </a>

      <div class="flex items-center gap-3">
        <button id="share-car-btn" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-2 transition-all">
          <span>Paylaş</span>
        </button>

        <button id="fav-detail-btn" data-id="${car.id}" class="px-5 py-2 rounded-xl bg-slate-900 hover:bg-red-950 border border-slate-700 text-xs font-bold flex items-center gap-2 transition-all ${fav ? 'text-red-500 border-red-500/40' : 'text-slate-200'}">
          <svg class="w-4 h-4 fav-icon" fill="${fav ? '#E63946' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span id="fav-detail-text">${fav ? 'Favorilerde' : 'Favorilere Ekle'}</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-center">
      <div class="lg:col-span-7 flex flex-col">
        <div class="relative w-full h-[360px] md:h-[480px] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 metallic-card group">
          <img 
            id="car-detail-main-img" 
            src="${imgSrc}" 
            alt="${car.fullName}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            onerror="this.onerror=null;this.src=window.getSvgPlaceholder ? window.getSvgPlaceholder({brand:'${car.brand}', model:'${car.model}', productionStart:${car.productionStart}, horsepower:${car.horsepower || 0}, bodyType:'${car.bodyType}'}) : '';"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-black/30"></div>
          
          <div class="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <span class="px-4 py-1.5 rounded-full bg-red-950/90 backdrop-blur-md border border-red-500/50 text-red-400 font-heading text-sm uppercase tracking-wider">
              ${car.bodyType} • Segment ${car.segment}
            </span>
            <span class="px-4 py-1.5 rounded-full bg-slate-950/90 backdrop-blur-md border border-slate-700/60 text-xs font-semibold text-slate-300">
              Üretim: ${car.productionStart} ${car.productionEnd ? '- ' + car.productionEnd : '(Devam Ediyor)'}
            </span>
          </div>
        </div>

        <div class="mt-3 flex items-center justify-between text-[11px] text-slate-400 px-2">
          ${credit ? `
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Görsel Kaynağı: <strong class="text-slate-300">${credit.author}</strong> (${credit.license})</span>
            </div>
            <a href="${credit.sourceUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-red-400 underline flex items-center gap-1 font-semibold">
              <span>Wikimedia Commons Lisans Sayfası</span>
              <span>&nearr;</span>
            </a>
          ` : `
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-slate-600"></span>
              <span>Görsel Kaynağı: WOC Özgün Tasarım Placeholder (Lisanslı)</span>
            </div>
          `}
        </div>
      </div>

      <div class="lg:col-span-5 flex flex-col justify-center">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-sm font-bold text-red-500 uppercase tracking-widest">${car.brand}</span>
          <span class="text-slate-600">•</span>
          <span class="text-xs font-semibold text-slate-400">${car.country}</span>
        </div>

        <h1 class="text-4xl md:text-5xl font-heading font-bold text-slate-100 mb-4 leading-none">
          ${car.fullName}
        </h1>

        <p class="text-sm text-slate-300 leading-relaxed mb-6">
          ${car.shortDescription}
        </p>

        <div class="grid grid-cols-2 gap-4 mb-6">
          <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <p class="text-xs text-slate-500 uppercase font-semibold">MOTOR GÜCÜ</p>
            <p class="text-2xl font-heading font-bold text-red-400 mt-1">${hpDisplay}</p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <p class="text-xs text-slate-500 uppercase font-semibold">0-100 KM/S</p>
            <p class="text-2xl font-heading font-bold text-slate-100 mt-1">${accelDisplay}</p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <p class="text-xs text-slate-500 uppercase font-semibold">MAKSİMUM HIZ</p>
            <p class="text-2xl font-heading font-bold text-slate-100 mt-1">${topSpeedDisplay}</p>
          </div>
          <div class="p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
            <p class="text-xs text-slate-500 uppercase font-semibold">TORK</p>
            <p class="text-2xl font-heading font-bold text-slate-100 mt-1">${torqueDisplay}</p>
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-red-950/30 border border-red-500/20">
          <p class="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">Tarihsel Önemi</p>
          <p class="text-xs text-slate-300 italic">"${car.importance}"</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
      <div class="lg:col-span-7">
        <h2 class="text-2xl font-heading font-bold text-slate-100 mb-6 flex items-center gap-3">
          <span class="w-2 h-6 bg-red-600 rounded-full"></span>
          Teknik Özellikler Tablosu
        </h2>

        <div class="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/60 divide-y divide-slate-800/80 text-sm">
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Marka & Model</span>
            <span class="text-slate-100 font-semibold">${car.brand} ${car.model}</span>
          </div>
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Üretim Yılları</span>
            <span class="text-slate-100 font-semibold">${car.productionStart} - ${car.productionEnd || 'Devam ediyor'}</span>
          </div>
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Menşei Ülke & Fabrika</span>
            <span class="text-slate-100 font-semibold">${car.country} (${car.productionCity || car.factory})</span>
          </div>
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Gövde Tipi & Segment</span>
            <span class="text-slate-100 font-semibold">${car.bodyType} (${car.segment} Segmenti)</span>
          </div>
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Motor Tipi</span>
            <span class="text-slate-100 font-semibold">${car.engine}</span>
          </div>
          ${car.engineDisplacement ? `
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Motor Hacmi</span>
            <span class="text-slate-100 font-semibold">${car.engineDisplacement} cc</span>
          </div>` : ''}
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Yakıt Türü</span>
            <span class="text-slate-100 font-semibold">${car.fuelType}</span>
          </div>
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Şanzıman & Çekiş</span>
            <span class="text-slate-100 font-semibold">${car.transmission} (${car.drivetrain})</span>
          </div>
          ${car.consumption ? `
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Yakıt Tüketimi (100km)</span>
            <span class="text-slate-100 font-semibold">${car.consumption} Litre</span>
          </div>` : ''}
          ${car.electricRange ? `
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Elektrikli Menzil</span>
            <span class="text-emerald-400 font-bold">${car.electricRange} km</span>
          </div>` : ''}
          ${car.batteryCapacity ? `
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Batarya Kapasitesi</span>
            <span class="text-slate-100 font-semibold">${car.batteryCapacity} kWh</span>
          </div>` : ''}
          <div class="flex justify-between p-4 hover:bg-slate-800/40 transition-colors">
            <span class="text-slate-400 font-medium">Ağırlık & Koltuk Kapasitesi</span>
            <span class="text-slate-100 font-semibold">${car.weight} kg • ${car.seats} Koltuk</span>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5">
        <h2 class="text-2xl font-heading font-bold text-slate-100 mb-6 flex items-center gap-3">
          <span class="w-2 h-6 bg-red-600 rounded-full"></span>
          Tarihçesi & Tasarım Hikayesi
        </h2>

        <div class="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-300 leading-relaxed text-sm space-y-4 mb-6">
          <p>${car.history}</p>
          <p>
            Jenerasyon: <strong class="text-slate-100">${car.generation || 'Standart'}</strong>. 
            Bu otomobil, dönemin mühendislik kriterlerini belirleyen gelişmiş gövde yapısı, aerodinamik detayları ve sürüş dinamiği ile otomotiv arşivlerinin baş köşesinde yer alır.
          </p>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900 border border-slate-800 mb-16 metallic-card">
      <a href="car-detail.html?id=${prevCar.id}" class="flex items-center gap-3 text-left group">
        <span class="w-10 h-10 rounded-full bg-slate-800 group-hover:bg-red-600 text-slate-200 group-hover:text-white flex items-center justify-center font-bold transition-all">&larr;</span>
        <div class="hidden sm:block">
          <p class="text-[10px] text-slate-500 uppercase font-semibold">Önceki Araç</p>
          <p class="text-sm font-heading font-bold text-slate-200 group-hover:text-red-400 transition-colors">${prevCar.fullName}</p>
        </div>
      </a>

      <a href="cars.html" class="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition-colors">
        Katalog Listesi
      </a>

      <a href="car-detail.html?id=${nextCar.id}" class="flex items-center gap-3 text-right group">
        <div class="hidden sm:block">
          <p class="text-[10px] text-slate-500 uppercase font-semibold">Sonraki Araç</p>
          <p class="text-sm font-heading font-bold text-slate-200 group-hover:text-red-400 transition-colors">${nextCar.fullName}</p>
        </div>
        <span class="w-10 h-10 rounded-full bg-slate-800 group-hover:bg-red-600 text-slate-200 group-hover:text-white flex items-center justify-center font-bold transition-all">&rarr;</span>
      </a>
    </div>

    ${similarCars.length > 0 ? `
    <div class="mb-16">
      <h2 class="text-3xl font-heading font-bold text-slate-100 mb-6">Benzer Otomobiller</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        ${similarCars.map(sc => `
          <a href="car-detail.html?id=${sc.id}" class="metallic-card rounded-2xl p-4 flex flex-col group">
            <div class="h-40 bg-slate-900 rounded-xl overflow-hidden mb-3 relative">
              <img src="${sc.image || getCarSvgPlaceholder(sc)}" alt="${sc.fullName}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" onerror="this.onerror=null;this.src=window.getSvgPlaceholder ? window.getSvgPlaceholder({brand:'${sc.brand}', model:'${sc.model}'}) : '';" />
            </div>
            <span class="text-[10px] font-bold text-red-500 uppercase tracking-widest">${sc.brand}</span>
            <h4 class="text-base font-heading font-bold text-slate-100 group-hover:text-red-400 transition-colors line-clamp-1">${sc.fullName}</h4>
            <p class="text-xs text-slate-400 mt-1">${sc.productionStart} • ${sc.horsepower ? sc.horsepower + ' HP' : 'EV'}</p>
          </a>
        `).join('')}
      </div>
    </div>` : ''}
  `;
}

function bindDetailEvents(car) {
  const shareBtn = document.getElementById('share-car-btn');
  const favBtn = document.getElementById('fav-detail-btn');
  const favText = document.getElementById('fav-detail-text');

  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href);
      showToast('Bağlantı panoya kopyalandı!', 'success');
    });
  }

  if (favBtn) {
    favBtn.addEventListener('click', () => {
      const newFavState = toggleFavorite(car.id, car.fullName);
      updateHeartButtonUI(favBtn, newFavState);
      if (favText) {
        favText.textContent = newFavState ? 'Favorilerde' : 'Favorilere Ekle';
      }
    });
  }
}

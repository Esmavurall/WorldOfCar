export function filterCars(cars, criteria = {}) {
  let result = [...cars];

  if (criteria.search && criteria.search.trim() !== '') {
    const q = criteria.search.trim().toLowerCase();
    result = result.filter(car => {
      return (
        car.fullName.toLowerCase().includes(q) ||
        car.brand.toLowerCase().includes(q) ||
        car.model.toLowerCase().includes(q) ||
        car.country.toLowerCase().includes(q) ||
        car.engine.toLowerCase().includes(q) ||
        car.bodyType.toLowerCase().includes(q) ||
        (car.shortDescription && car.shortDescription.toLowerCase().includes(q))
      );
    });
  }

  if (criteria.brand && criteria.brand !== 'all') {
    result = result.filter(car => car.brand === criteria.brand);
  }

  if (criteria.country && criteria.country !== 'all') {
    result = result.filter(car => car.country === criteria.country);
  }

  if (criteria.bodyType && criteria.bodyType !== 'all') {
    result = result.filter(car => car.bodyType.toLowerCase() === criteria.bodyType.toLowerCase());
  }

  if (criteria.fuelType && criteria.fuelType !== 'all') {
    result = result.filter(car => car.fuelType.toLowerCase() === criteria.fuelType.toLowerCase());
  }

  if (criteria.segment && criteria.segment !== 'all') {
    result = result.filter(car => car.segment === criteria.segment);
  }

  if (criteria.transmission && criteria.transmission !== 'all') {
    result = result.filter(car => car.transmission.toLowerCase() === criteria.transmission.toLowerCase());
  }

  if (criteria.drivetrain && criteria.drivetrain !== 'all') {
    result = result.filter(car => car.drivetrain.toUpperCase() === criteria.drivetrain.toUpperCase());
  }

  if (criteria.yearMin) {
    result = result.filter(car => car.productionStart >= Number(criteria.yearMin));
  }
  if (criteria.yearMax) {
    result = result.filter(car => car.productionStart <= Number(criteria.yearMax));
  }

  if (criteria.hpMin) {
    result = result.filter(car => car.horsepower >= Number(criteria.hpMin));
  }
  if (criteria.hpMax) {
    result = result.filter(car => car.horsepower <= Number(criteria.hpMax));
  }

  if (criteria.accelMax) {
    result = result.filter(car => car.acceleration && car.acceleration <= Number(criteria.accelMax));
  }

  if (criteria.era && criteria.era !== 'all') {
    if (criteria.era === 'classic') {
      result = result.filter(car => car.isClassic || car.productionStart < 2000);
    } else if (criteria.era === 'modern') {
      result = result.filter(car => !car.isClassic && car.productionStart >= 2000);
    }
  }

  if (criteria.sort) {
    switch (criteria.sort) {
      case 'name-asc':
        result.sort((a, b) => a.fullName.localeCompare(b.fullName));
        break;
      case 'name-desc':
        result.sort((a, b) => b.fullName.localeCompare(a.fullName));
        break;
      case 'year-desc':
        result.sort((a, b) => b.productionStart - a.productionStart);
        break;
      case 'year-asc':
        result.sort((a, b) => a.productionStart - b.productionStart);
        break;
      case 'hp-desc':
        result.sort((a, b) => (b.horsepower || 0) - (a.horsepower || 0));
        break;
      case 'speed-desc':
        result.sort((a, b) => (b.topSpeed || 0) - (a.topSpeed || 0));
        break;
      case 'accel-asc':
        result.sort((a, b) => (a.acceleration || 999) - (b.acceleration || 999));
        break;
      case 'range-desc':
        result.sort((a, b) => (b.electricRange || 0) - (a.electricRange || 0));
        break;
      default:
        break;
    }
  }

  return result;
}

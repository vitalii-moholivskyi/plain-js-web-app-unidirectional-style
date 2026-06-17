// favoritesStorage.js — шар збереження «обраного» між сесіями.
// Інкапсулює localStorage + JSON-серіалізацію та обробку помилок.
// Решта коду працює зі звичайними масивами/об'єктами і не знає про localStorage.
//
// Файл лежить у папці storage/ навмисно: якщо зʼявиться інше сховище (наприклад
// історія пошуку чи налаштування), поряд додамо searchHistoryStorage.js тощо.

import { STORAGE_KEY } from '../config.js';

export function loadFavorites() {
  try {
    // localStorage зберігає лише рядки → десеріалізуємо JSON.
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    // Якщо у сховищі зіпсований JSON — не валимо застосунок, повертаємо [].
    return [];
  }
}

export function saveFavorites(favorites) {
  // Об'єкти/масиви треба серіалізувати в рядок перед збереженням.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

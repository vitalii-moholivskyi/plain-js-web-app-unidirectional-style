// main.js — стартовий скрипт веб-застосунку
// Створює стан (store), підписує на нього рендер і реєструє обробники подій.

import { loadFavorites } from './storage/favoritesStorage.js';
import { Store } from './store.js';
import { render } from './ui/render.js';
import { createSearchHandler } from './handlers/searchHandler.js';
import { createFavoritesHandler } from './handlers/favoritesHandler.js';

// 1. Створюємо стан. Обране одразу підтягуємо зі сховища.
const store = new Store({
  query: '',
  status: 'idle', // idle | loading | success | error
  shows: [],
  error: null,
  favorites: loadFavorites(),
});

// 2. Підписуємо UI на стан: будь-яка зміна стану → автоматична перемальовка.
store.subscribe(render);
render(store.getState()); // перший рендер (показати збережене обране)

// 3. Реєструємо обробники. Вони змінюють СТАН, а не DOM напряму.
const form = document.querySelector('#searchForm');
form.addEventListener('submit', createSearchHandler(store));

// Делегування: один слухач на весь контейнер результатів.
const results = document.querySelector('#results');
results.addEventListener('click', createFavoritesHandler(store));

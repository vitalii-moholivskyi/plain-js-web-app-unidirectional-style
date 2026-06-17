// config.js — константи застосунку в одному місці.
// Щоб не хардкодити рядки (URL, ключі) по всьому коду: змінилося API — правимо тут.

// https, а не http: інакше на GitHub Pages буде mixed-content помилка.
export const API_BASE = 'https://api.tvmaze.com';

// Ключ, під яким зберігаємо обране в localStorage.
export const STORAGE_KEY = 'tv-favorites';

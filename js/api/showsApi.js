// showsApi.js — шар роботи з мережею для РЕСУРСУ «серіали» (shows).
// Більше ніхто в застосунку не знає про fetch, URL чи формат TVMaze.
// Якщо API зміниться, потрібно вносити зміни тільки в цей файл, решта коду не помічає різниці.
//
// Файл лежить у папці навмисно: коли зʼявиться інший ресурс (наприклад
// люди чи епізоди), поряд додамо peopleApi.js / episodesApi.js — кожен ресурс
// у власному файлі, а не все в одному.

import { API_BASE } from '../config.js';

// Пошук серіалів за назвою. Повертає масив у ЗРУЧНОМУ для нас форматі.
export async function searchShows(query) {
  const url = `${API_BASE}/search/shows?q=${encodeURIComponent(query)}`;
  const response = await fetch(url);

  // fetch НЕ кидає помилку на 404/500 — перевіряємо самі.
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();

  // Нормалізація: «сирий» формат TVMaze (result.show.*) перетворюємо на пласкі
  // об'єкти. UI не повинен знати про вкладеність API — це робота шару даних.
  return data.map(({ show }) => ({
    id: show.id,
    name: show.name,
    image: show.image?.medium ?? null,
    rating: show.rating?.average ?? null,
    genres: show.genres ?? [],
  }));
}

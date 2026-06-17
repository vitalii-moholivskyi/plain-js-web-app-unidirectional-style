// favoritesView.js — ВІДОБРАЖЕННЯ списку «Обране».
// Звертається до DOM лише в межах контейнера #favorites.
//
// Декларативний стиль: перемальовуємо весь список зі стану (а не додаємо/прибираємо
// окремий <li>, як в імперативному прикладі).

import { escapeHtml } from './escapeHtml.js';

const favoritesEl = document.querySelector('#favorites');

export function renderFavorites({ favorites }) {
  if (favorites.length === 0) {
    favoritesEl.innerHTML = '<li class="empty">Список порожній</li>';
    return;
  }
  favoritesEl.innerHTML = favorites
    .map((f) => `<li>${escapeHtml(f.name)}</li>`)
    .join('');
}

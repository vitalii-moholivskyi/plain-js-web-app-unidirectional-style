// resultsView.js — ВІДОБРАЖЕННЯ результатів пошуку (сітка карток).
// Звертається до DOM лише в межах контейнера #results.
//
// Декларативний стиль: будуємо HTML зі стану і перемальовуємо ВЕСЬ список
// (на відміну від точкових мутацій в імперативному прикладі).

import { escapeHtml } from './escapeHtml.js';

const resultsEl = document.querySelector('#results');

export function renderResults({ shows, favorites }) {
  const favoriteIds = new Set(favorites.map((f) => f.id));
  resultsEl.innerHTML = shows
    .map((show) => cardTemplate(show, favoriteIds.has(show.id)))
    .join('');
}

function cardTemplate(show, isFavorite) {
  const poster = show.image
    ? `<img src="${show.image}" alt="Постер ${escapeHtml(show.name)}">`
    : `<div class="no-image">Без зображення</div>`;
  return `
    <article class="card" data-id="${show.id}">
      ${poster}
      <h3>${escapeHtml(show.name)}</h3>
      <p>${show.rating ? `⭐ ${show.rating}` : 'Без рейтингу'}</p>
      <button class="fav-btn" data-action="toggle-favorite">
        ${isFavorite ? '★ В обраному' : '☆ В обране'}
      </button>
    </article>`;
}

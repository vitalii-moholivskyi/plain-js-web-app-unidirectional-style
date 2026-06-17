// statusView.js — ВІДОБРАЖЕННЯ статусу пошуку (завантаження / помилка / порожньо).
// Звертається до DOM лише в межах контейнера #status.
//
// Декларативний стиль: функція отримує СТАН і малює відповідний статус —
// її не викликають вручну, вона спрацьовує сама при кожній зміні стану.

const statusEl = document.querySelector('#status');

export function renderStatus({ status, error, shows, query }) {
  if (status === 'loading') {
    statusEl.textContent = 'Завантаження...';
  } else if (status === 'error') {
    statusEl.textContent = `Помилка: ${error}`;
  } else if (status === 'success' && shows.length === 0) {
    statusEl.textContent = `Нічого не знайдено за запитом «${query}».`;
  } else {
    statusEl.textContent = '';
  }
}

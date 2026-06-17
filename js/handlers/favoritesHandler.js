// favoritesHandler.js — обробник кліків у сітці результатів (делегування подій).
// Один обробник на контейнер #results замість обробника на кожну картку.
//
// Декларативний стиль: рахуємо новий список обраного і змінюємо СТАН
// (store.setState), а UI оновлюється сам. Жодних точкових мутацій DOM.
//
// Фабрика: отримує store і повертає сам обробник події.

import { saveFavorites } from '../storage/favoritesStorage.js';

export function createFavoritesHandler(store) {
  return (e) => {
    const button = e.target.closest('[data-action="toggle-favorite"]');
    if (!button) return;

    const id = Number(button.closest('.card').dataset.id);
    const { shows, favorites } = store.getState();
    const exists = favorites.some((f) => f.id === id);

    const nextFavorites = exists
      ? favorites.filter((f) => f.id !== id)
      : [...favorites, shows.find((s) => s.id === id)];

    saveFavorites(nextFavorites); // зберігаємо у localStorage
    store.setState({ favorites: nextFavorites }); // оновлюємо стан → UI сам перемалюється
  };
}

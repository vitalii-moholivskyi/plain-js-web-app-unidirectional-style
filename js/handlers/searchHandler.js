// searchHandler.js — обробник події submit форми пошуку.
// Декларативний стиль: обробник НЕ чіпає DOM — він лише змінює СТАН у store,
// а UI перемальовується сам (через підписку render на store).
//
// Фабрика: отримує store і повертає сам обробник події.

import { searchShows } from '../api/showsApi.js';

export function createSearchHandler(store) {
  return async (e) => {
    e.preventDefault();
    const query = e.currentTarget.elements.query.value.trim();
    if (!query) return;

    // Змінюємо лише СТАН — про показ «завантаження» подбає renderStatus.
    store.setState({ status: 'loading', query, shows: [], error: null });
    try {
      const shows = await searchShows(query);
      store.setState({ status: 'success', shows });
    } catch (err) {
      store.setState({ status: 'error', error: err.message });
    }
  };
}

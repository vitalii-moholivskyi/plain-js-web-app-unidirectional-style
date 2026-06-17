// render.js — головна функція рендеру: отримує ВЕСЬ стан і перемальовує сторінку,
// делегуючи кожну секцію своєму модулю-в'ю.
// main.js підписує її на store — тож вона викликається сама за будь-якої зміни стану.

import { renderStatus } from './statusView.js';
import { renderResults } from './resultsView.js';
import { renderFavorites } from './favoritesView.js';

export function render(state) {
  renderStatus(state);
  renderResults(state);
  renderFavorites(state);
}

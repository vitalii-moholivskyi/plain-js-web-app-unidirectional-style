// store.js — ЄДИНЕ ДЖЕРЕЛО ПРАВДИ (single source of truth).
// Дані живуть ТУТ, а не розкидані по DOM. UI лише відображає цей стан.
//
// Як працює цикл «дані → стан → UI»:
//   setState(...) змінює стан  →  Store сповіщає підписників  →  ті перемальовують UI.
//
// Це спрощена модель реактивності з React/Vue:
// ти ніколи не чіпаєш DOM руками — ти змінюєш стан, а UI оновлюється сам (render функціями,
// які ми написали і заздалегідь підписали на оновлення стану).

export class Store {
  // Приватні поля (#)
  // Ззовні стан не можна змінити напряму, лише через setState().
  #state;
  #listeners = [];

  constructor(initialState) {
    this.#state = initialState;
  }

  getState() {
    return this.#state;
  }

  // Часткове оновлення: зливаємо patch у поточний стан і сповіщаємо UI.
  setState(patch) {
    this.#state = { ...this.#state, ...patch };
    this.#notify();
  }

  // Підписка на зміни стану. Повертає функцію відписки.
  subscribe(listener) {
    this.#listeners.push(listener);
    return () => {
      this.#listeners = this.#listeners.filter((l) => l !== listener);
    };
  }

  #notify() {
    for (const listener of this.#listeners) {
      listener(this.#state);
    }
  }
}

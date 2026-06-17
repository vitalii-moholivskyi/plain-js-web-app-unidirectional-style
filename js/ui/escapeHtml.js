// escapeHtml.js — спільний хелпер екранування HTML (захист від XSS).
// Використовується там, де ми будуємо розмітку через innerHTML (resultsView,
// favoritesView), тож лежить окремо, щоб не дублювати його у двох файлах.
//
// Дані з API — НЕДОВІРЕНІ. Без екранізації назва на кшталт
// <img src=x onerror=alert(1)> виконається = XSS-вразливість.
// Для кібербезпеки це принципово; у проді беруть готову бібліотеку (DOMPurify).
export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

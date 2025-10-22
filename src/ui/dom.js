export function qs(sel) {
  return document.querySelector(sel);
}

export function render(el, html) {
  el.innerHTML = html;
}

export function append(el, html) {
  el.insertAdjacentHTML('beforeend', html);
}

export function clear(el) {
  el.innerHTML = '';
}

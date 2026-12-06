// Retype an element's text one character at a time, like a typewriter.
export function typeOut(el, text, msPerChar = 45) {
  return new Promise((resolve) => {
    let i = 0;
    el.textContent = '';
    const timer = setInterval(() => {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) {
        clearInterval(timer);
        resolve();
      }
    }, msPerChar);
  });
}

// Types every [data-type] element once. The full text stays in the HTML for no-JS and reduced motion.
export function initTyping() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('[data-type]').forEach((el) => typeOut(el, el.textContent.trim()));
}

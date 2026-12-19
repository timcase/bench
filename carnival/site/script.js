// Fieldnote's script, shared by ledger and carnival. It runs after the
// page has loaded (the <script> tag is deferred).

// Theme: system, light or dark. ?theme=dark in the URL picks one.
const root = document.documentElement;
const themeButton = document.getElementById('theme');
const modes = ['system', 'light', 'dark'];

function setTheme(mode) {
  if (mode === 'system') delete root.dataset.theme;
  else root.dataset.theme = mode;
  themeButton.textContent = `Theme: ${mode}`;
  themeButton.dataset.mode = mode;
}
themeButton.addEventListener('click', () => {
  const next = modes.indexOf(themeButton.dataset.mode) + 1;
  setTheme(modes[next % modes.length]);
});
const asked = new URLSearchParams(location.search).get('theme');
setTheme(modes.includes(asked) ? asked : 'system');

// Dialogs: data-open="<id>" opens one, data-close closes its own.
document.querySelectorAll('[data-open]').forEach((b) =>
  b.addEventListener('click', () =>
    document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('[data-close]').forEach((b) =>
  b.addEventListener('click', () => b.closest('dialog').close()));

// The header rises once the page scrolls under it.
const header = document.querySelector('.site-header');
const onScroll = () =>
  header.classList.toggle('scrolled', window.scrollY > 0);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// The form is a demo: it doesn't go anywhere.
document.getElementById('start').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
});

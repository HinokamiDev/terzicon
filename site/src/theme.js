// The button for the dark view. BrandStyle.astro does the work.
const root = document.documentElement;

function show() {
  const isDark = root.dataset.theme === 'dark';
  for (const button of document.querySelectorAll('.theme-button')) {
    button.setAttribute('aria-pressed', String(isDark));
  }
  const color = getComputedStyle(root).getPropertyValue('--paper');
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', color);
}

for (const button of document.querySelectorAll('.theme-button')) {
  button.addEventListener('click', () =>
    window.terzicon.chooseTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'),
  );
}
addEventListener('dressed', show);
show();

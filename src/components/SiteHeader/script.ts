export function toggleStudioTheme(): 'light' | 'dark' {
  const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('studio-theme', next);
  window.dispatchEvent(new CustomEvent('studio-theme-change', { detail: { theme: next } }));
  return next;
}

export function bindSiteHeaderInteractions(): void {
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const paletteBtn = document.querySelector<HTMLButtonElement>('[data-palette-trigger]');
  const menuBtn = document.querySelector<HTMLButtonElement>('[data-mobile-menu-toggle]');
  const mobileDrawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');

  if (themeBtn && !themeBtn.dataset.bound) {
    themeBtn.dataset.bound = 'true';
    themeBtn.addEventListener('click', () => {
      const next = toggleStudioTheme();
      themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
    });
  }

  if (paletteBtn && !paletteBtn.dataset.bound) {
    paletteBtn.dataset.bound = 'true';
    paletteBtn.addEventListener('click', () => {
      window.__openCommandPalette?.();
    });
  }

  if (menuBtn && mobileDrawer && !menuBtn.dataset.bound) {
    menuBtn.dataset.bound = 'true';
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.dataset.open = String(!expanded);
    });
  }
}

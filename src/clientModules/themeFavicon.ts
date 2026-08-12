const faviconByTheme = {
  dark: '/img/favicon-dark.png',
  light: '/img/favicon-light.png',
};

function updateFavicon() {
  if (typeof document === 'undefined') {
    return;
  }

  const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');

  if (!favicon) {
    favicon = document.createElement('link');
    favicon.rel = 'icon';
    document.head.appendChild(favicon);
  }

  favicon.href = faviconByTheme[theme];
}

if (typeof window !== 'undefined' && typeof MutationObserver !== 'undefined') {
  updateFavicon();

  const observer = new MutationObserver(updateFavicon);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
}

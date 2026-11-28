(() => {
  const key = 'acg-lightning-theme';
  const root = document.documentElement;
  let saved = '';
  try { saved = localStorage.getItem(key) || ''; } catch {}
  const valid = saved === 'light' || saved === 'dark';
  const systemDark = typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = valid ? saved : (systemDark ? 'dark' : 'light');
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = theme === 'dark' ? '#121212' : '#f7f5f0';
})();

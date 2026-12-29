(function () {
  var root = document.documentElement;
  var SKIN_KEY = 'cysekeen_blog_skin';
  var ORIG_THEME_KEY = 'cysekeen_blog_orig_theme';
  var VALID_SKINS = ['orig', 'terminal', 'paper'];

  function getSaved(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function setSaved(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  function applyThemeSync(theme) {
    root.setAttribute('data-theme', theme);
    setSaved('cysekeen_blog_theme', theme);
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '浅色模式' : '深色模式';
      btn.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    }
  }

  function currentSkin() {
    var s = root.getAttribute('data-skin') || 'orig';
    return VALID_SKINS.indexOf(s) >= 0 ? s : 'orig';
  }

  function syncButtons() {
    var cur = currentSkin();
    document.querySelectorAll('[data-skin-pick]').forEach(function (b) {
      var on = b.getAttribute('data-skin-pick') === cur;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function rememberOrigTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') setSaved(ORIG_THEME_KEY, t);
  }

  function setSkin(skin, announce) {
    if (VALID_SKINS.indexOf(skin) < 0) skin = 'orig';
    var prev = currentSkin();
    if (prev === 'orig' && skin !== 'orig') rememberOrigTheme();
    root.setAttribute('data-skin', skin);
    setSaved(SKIN_KEY, skin);

    if (skin === 'terminal') applyThemeSync('dark');
    else if (skin === 'paper') applyThemeSync('light');
    else applyThemeSync(getSaved(ORIG_THEME_KEY, 'light'));

    syncButtons();
  }

  document.querySelectorAll('[data-skin-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      setSkin(b.getAttribute('data-skin-pick'), true);
    });
  });

  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTimeout(function () {
        if (currentSkin() === 'orig') rememberOrigTheme();
        syncButtons();
      }, 0);
    });
  }

  if (!root.getAttribute('data-skin')) root.setAttribute('data-skin', 'orig');
  syncButtons();
})();

(function () {
  var root = document.documentElement;
  var THEME_KEY = 'cysekeen_blog_theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.textContent = theme === 'dark' ? '浅色模式' : '深色模式';
      btn.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    }
  }

  var initial = root.getAttribute('data-theme') || 'light';
  applyTheme(initial);

  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function bindCopyBtn(btn, getText, defaultLabel) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var label = defaultLabel || btn.textContent;
      copyText(getText()).then(function () {
        btn.textContent = '已复制 ✓';
        setTimeout(function () { btn.textContent = label; }, 1600);
      });
    });
  }

  document.querySelectorAll('.pc-copy').forEach(function (btn) {
    var card = btn.closest('.prompt-card');
    var pre = card ? card.querySelector('pre code') : null;
    if (pre) bindCopyBtn(btn, function () { return pre.textContent; }, btn.textContent);
  });

  document.querySelectorAll('.prose pre:not(.prompt-pre)').forEach(function (pre) {
    if (pre.parentElement.classList.contains('code-wrap')) return;
    var wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = '复制';
    wrap.appendChild(btn);
    var code = pre.querySelector('code');
    bindCopyBtn(btn, function () { return (code || pre).textContent; }, '复制');
  });

  var prog = document.getElementById('readProgress');
  var backTop = document.getElementById('backTop');
  function onScroll() {
    var h = document.documentElement;
    if (prog) {
      var total = h.scrollHeight - h.clientHeight;
      var pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
      prog.style.width = Math.min(100, Math.max(0, pct)) + '%';
    }
    if (backTop) backTop.classList.toggle('show', window.scrollY > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-list a[href^="#"]'));
  if (tocLinks.length) {
    var headings = tocLinks.map(function (a) {
      return document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));
    }).filter(Boolean);
    if ('IntersectionObserver' in window && headings.length) {
      var visible = new Map();
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { visible.set(en.target.id, en.isIntersecting); });
        var currentId = null;
        for (var i = 0; i < headings.length; i++) {
          var h = headings[i];
          var rect = h.getBoundingClientRect();
          if (rect.top <= 120) currentId = h.id;
          else break;
        }
        if (!currentId) currentId = headings[0].id;
        tocLinks.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
        });
      }, { rootMargin: '-80px 0px -60% 0px', threshold: [0, 1] });
      headings.forEach(function (h) { obs.observe(h); });
    }
  }

  var searchInput = document.getElementById('postSearch');
  var tagBtns = Array.prototype.slice.call(document.querySelectorAll('.tag-btn'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.post-card[data-tags]'));
  var emptyEl = document.getElementById('emptyHint');
  var activeTag = 'all';

  function applyFilter() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var shown = 0;
    cards.forEach(function (c) {
      var tags = (c.getAttribute('data-tags') || '').split('|');
      var text = c.textContent.toLowerCase();
      var tagOk = activeTag === 'all' || tags.indexOf(activeTag) !== -1;
      var qOk = !q || text.indexOf(q) !== -1 || (c.getAttribute('data-desc') || '').toLowerCase().indexOf(q) !== -1 || (c.getAttribute('data-body') || '').toLowerCase().indexOf(q) !== -1;
      var ok = tagOk && qOk;
      c.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    if (emptyEl) emptyEl.hidden = shown > 0;
  }
  if (searchInput) searchInput.addEventListener('input', applyFilter);
  tagBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      activeTag = b.getAttribute('data-tag');
      tagBtns.forEach(function (x) { x.classList.toggle('active', x === b); });
      applyFilter();
    });
  });
})();

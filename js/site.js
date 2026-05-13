/* pre_web/js/site.js — 语言切换 + 复制按钮 + scrollspy. 零依赖. */

(function () {
  'use strict';

  // ===== 语言切换 =====
  var STORAGE_KEY = 'pre_web_lang';
  var supported = ['en', 'zh'];

  function getInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && supported.indexOf(saved) >= 0) return saved;
    } catch (_) {}
    var nav = (navigator.language || 'en').toLowerCase();
    return nav.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function applyLang(lang) {
    if (supported.indexOf(lang) < 0) lang = 'en';
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    var other = lang === 'en' ? 'zh' : 'en';
    var i, els;
    els = document.querySelectorAll('.lang-' + other);
    for (i = 0; i < els.length; i++) els[i].classList.add('hidden');
    els = document.querySelectorAll('.lang-' + lang);
    for (i = 0; i < els.length; i++) els[i].classList.remove('hidden');

    var btns = document.querySelectorAll('.lang-toggle button[data-set-lang]');
    for (i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute('data-set-lang') === lang) btns[i].classList.add('active');
      else btns[i].classList.remove('active');
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
  }

  function bindLangToggle() {
    var btns = document.querySelectorAll('.lang-toggle button[data-set-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        applyLang(e.currentTarget.getAttribute('data-set-lang'));
      });
    }
  }

  // ===== 复制按钮 =====
  function bindCopy() {
    var btns = document.querySelectorAll('.copy-btn[data-copy-target]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (e) {
        var btn = e.currentTarget;
        var target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!target) return;
        var text = target.innerText || target.textContent || '';
        var done = function () {
          var original = btn.innerHTML;
          btn.textContent = '✓ copied';
          btn.classList.add('copied');
          setTimeout(function () {
            btn.innerHTML = original;
            btn.classList.remove('copied');
          }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else {
          fallback();
        }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_) {}
          document.body.removeChild(ta);
          done();
        }
      });
    }
  }

  // ===== Scrollspy: 滚到哪个 section 就高亮哪个 tab + 更新 appbar ctx =====
  function startScrollSpy() {
    var tabs = document.querySelectorAll('.tab[data-section]');
    if (!tabs.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    for (var i = 0; i < tabs.length; i++) {
      byId[tabs[i].getAttribute('data-section')] = tabs[i];
    }

    var sections = [];
    for (var k in byId) {
      var s = document.getElementById(k);
      if (s) sections.push(s);
    }

    var ctx = document.getElementById('appbar-ctx');

    var io = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (e) { return e.isIntersecting; });
      if (!visible.length) return;
      visible.sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });
      var id = visible[0].target.id;
      for (var k in byId) {
        if (k === id) byId[k].classList.add('active');
        else byId[k].classList.remove('active');
      }
      if (ctx) ctx.textContent = '~/' + (id === 'top' ? 'landing' : id);
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

    for (var j = 0; j < sections.length; j++) io.observe(sections[j]);
  }

  // ===== smooth scroll anchor (CSS scroll-behavior fallback) =====
  function bindAnchors() {
    var links = document.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (e) {
        var href = e.currentTarget.getAttribute('href');
        if (href === '#' || href.length < 2) return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        // tab-bar 是 sticky 在顶, 偏移它的高度
        var tabBar = document.getElementById('tab-bar');
        var appBar = document.querySelector('.appbar');
        var offset = (tabBar ? tabBar.offsetHeight : 0) + (appBar ? appBar.offsetHeight : 0) + 4;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
        if (location.hash !== href) history.pushState(null, '', href);
      });
    }
  }

  // ===== 启动 =====
  function init() {
    applyLang(getInitialLang());
    bindLangToggle();
    bindCopy();
    bindAnchors();
    startScrollSpy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

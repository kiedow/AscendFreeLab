/* ============================================================
   AFL — script.js
   Глобальные утилиты: навигация, аккордеоны, счётчики гайдов,
   применение пользовательских настроек на всех страницах.
   ============================================================ */
(function () {
  'use strict';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }

  /* ---------- Подсветка активного пункта bottom-nav ---------- */
  function markActiveBottomNav() {
    var path = location.pathname.split('/').pop() || 'index.html';
    $$('.bottom-nav .nav-item').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href === path) a.classList.add('active');
      else a.classList.remove('active');
    });
  }

  /* ---------- Аккордеон .topic ---------- */
  function initTopics() {
    $$('.topic').forEach(function (topic) {
      var header = topic.querySelector('.topic-header');
      if (!header) return;
      if (header.tagName === 'A') return; /* карточка-ссылка, не аккордеон */
      header.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('a, button')) return;
        topic.classList.toggle('open');
      });
    });
  }

  /* ---------- Автоподсчёт гайдов (.topic-count) ---------- */
  function countGuides() {
    $$('.topic').forEach(function (topic) {
      var countEl = topic.querySelector('.topic-count');
      if (!countEl) return;
      if (countEl.hasAttribute('data-static')) return;
      var links = topic.querySelectorAll('.topic-guides li a');
      if (links.length > 0) {
        countEl.textContent = String(links.length);
      }
    });
  }

  /* ---------- Генератор карточек (для индекса/главной) ---------- */
  function generateCards() {
    $$('[data-card-list]').forEach(function (list) {
      var items = [];
      try { items = JSON.parse(list.getAttribute('data-card-list') || '[]'); } catch (e) {}
      if (!items.length) return;
      list.innerHTML = items.map(function (it) {
        return '<a class="btn" href="' + (it.href || '#') + '">' +
               '<span>' + (it.title || '') + '</span>' +
               '<span class="btn-arrow">→</span></a>';
      }).join('');
    });
  }

  /* ---------- Защита контента ---------- */
  function protectContent() {
    try { document.addEventListener('contextmenu', function (e) { e.preventDefault(); }, { passive: false }); } catch (e) {}
    try {
      document.addEventListener('keydown', function (e) {
        if (e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
            (e.ctrlKey && e.key === 'U')) {
          e.preventDefault();
        }
      });
    } catch (e) {}
  }

  /* ---------- Применение настроек на всех страницах ---------- */
  function applyGlobalSettings() {
    var root = document.documentElement;

    /* Размер шрифта */
    var fs = safeGet('afl_setting_fontsize') || 'm';
    root.style.fontSize = (fs === 's') ? '14px' : (fs === 'l') ? '18px' : '16px';

    /* Плотность */
    var density = safeGet('afl_setting_density') || 'comfort';
    document.body.classList.toggle('compact', density === 'compact');
    document.body.classList.toggle('ultra', density === 'ultra');

    /* Счётчики гайдов */
    var showCounts = safeGet('afl_setting_showcounts') !== '0';
    document.body.classList.toggle('hide-counts', !showCounts);

    /* Верхняя панель на мобильных */
    var topbarMobile = safeGet('afl_setting_topbarmobile') !== '0';
    document.body.classList.toggle('hide-topbar-mobile', !topbarMobile);

    /* Плавные переходы */
    var pageFade = safeGet('afl_setting_pagefade') !== '0';
    document.body.classList.toggle('no-page-fade', !pageFade);

    /* FAQ в профиле */
    var faqHide = safeGet('afl_setting_faqhide') === '1';
    var faqBlock = document.getElementById('faqBlock');
    if (faqBlock) faqBlock.style.display = faqHide ? 'none' : '';

    /* Версия */
    var showVersion = safeGet('afl_setting_showversion') !== '0';
    $$('.version').forEach(function (v) { v.style.display = showVersion ? '' : 'none'; });

    /* Гайды: шрифт и ширина */
    var guideFont = safeGet('afl_setting_guidefont') || 'm';
    root.style.setProperty('--guide-font',
      guideFont === 's' ? '0.9rem' : guideFont === 'l' ? '1.15rem' : '1rem');

    var guideWidth = safeGet('afl_setting_guidewidth') || '760';
    root.style.setProperty('--guide-width', guideWidth + 'px');

    /* Лидерборд в BonePlay */
    var showLb = safeGet('afl_setting_bplb') !== '0';
    var foldLb = document.getElementById('foldLeaderboard');
    if (foldLb) foldLb.style.display = showLb ? '' : 'none';
  }

  /* ---------- Прогресс чтения гайда ---------- */
  function initGuideProgress() {
    var guide = document.querySelector('.guide-page');
    if (!guide) return;
    if (safeGet('afl_setting_guideprogress') === '0') return;

    var bar = document.createElement('div');
    bar.id = 'aflGuideProgress';
    document.body.appendChild(bar);

    function update() {
      var rect = guide.getBoundingClientRect();
      var total = guide.scrollHeight - window.innerHeight;
      var scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      var pct = total > 0 ? (scrolled / total) * 100 : 0;
      bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Плавные переходы между страницами ---------- */
  function initPageFade() {
    if (safeGet('afl_setting_pagefade') === '0') {
      document.body.classList.add('no-page-fade');
    }
  }

  /* ---------- Инициализация ---------- */
  function init() {
    markActiveBottomNav();
    initTopics();
    countGuides();
    generateCards();
    protectContent();
    applyGlobalSettings();
    initGuideProgress();
    initPageFade();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* Экспорт для внешнего использования */
  window.AFL = {
    applyGlobalSettings: applyGlobalSettings,
    countGuides: countGuides,
    markActiveBottomNav: markActiveBottomNav
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  const THEMES = [
    { id: 'dark', name: 'Тёмная', color: '#000000' },
    { id: 'light', name: 'Светлая', color: '#f4f7f5' },
    { id: 'ocean', name: 'Океан', color: '#0f172a' },
    { id: 'forest', name: 'Лесная', color: '#0a1a0a' },
    { id: 'sunset', name: 'Закат', color: '#1a0b12' },
    { id: 'yellow', name: 'Желтая', color: '#1a1500' },
    { id: 'softpink', name: 'Пудровая', color: '#1a1114' },
    { id: 'nord', name: 'Nord', color: '#2e3440' },
    { id: 'dracula', name: 'Dracula', color: '#282a36' },
    { id: 'cyberpunk', name: 'Киберпанк', color: '#fcee0a' },
    { id: 'matcha', name: 'Матча', color: '#1a1e1a' },
    { id: 'monochrome', name: 'Моно', color: '#121212' },
    { id: 'purple', name: 'Фиолет', color: '#1a0b2e' },
    { id: 'coffee', name: 'Кофе', color: '#1c1410' },
    { id: 'mint', name: 'Мята', color: '#0f1a17' },
    { id: 'midnight', name: 'Полночь', color: '#0b132b' },
    { id: 'crimson', name: 'Багровая', color: '#1a0505' },
    { id: 'sand', name: 'Песок', color: '#1a180f' },
    { id: 'neon', name: 'Неон', color: '#00ff00' },
    { id: 'vintage', name: 'Винтаж', color: '#1c1816' },
    { id: 'arctic', name: 'Арктика', color: '#f0f8ff' },
    { id: 'lava', name: 'Лава', color: '#ff4500' },
    { id: 'emerald', name: 'Изумруд', color: '#022c22' },
    { id: 'sakura', name: 'Сакура', color: '#1a0f14' },
    { id: 'matrix', name: 'Матрица', color: '#00ff41' },
    { id: 'royal', name: 'Роял', color: '#0a0a2a' }
  ];

  const themeGrid = document.getElementById('themeGrid');
  const currentThemeName = document.getElementById('currentThemeName');
  const liquidGlassToggle = document.getElementById('liquidGlassToggle');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeTopic = document.getElementById('themeTopic');

  // 1. Отрисовка тем
  if (themeGrid) {
    themeGrid.innerHTML = '';
    THEMES.forEach(theme => {
      const btn = document.createElement('div');
      btn.className = 'theme-btn-item';
      btn.dataset.themeValue = theme.id;
      btn.innerHTML = `<div class="theme-circle" style="background: ${theme.color};"></div><div class="theme-label">${theme.name}</div>`;
      themeGrid.appendChild(btn);
    });
  }

  // 2. Применение темы
  function applyTheme(themeId) {
    const themeObj = THEMES.find(t => t.id === themeId) || THEMES[0];
    document.documentElement.setAttribute('data-theme', themeId);
    if (currentThemeName) currentThemeName.textContent = themeObj.name;
    document.querySelectorAll('.theme-btn-item').forEach(btn => {
      if (btn.dataset.themeValue === themeId) btn.classList.add('active');
      else btn.classList.remove('active');
    });
    try { localStorage.setItem('afl_theme', themeId); } catch (e) {}
  }

  // 3. Liquid Glass
  function applyLiquidGlass(isActive) {
    if (isActive) {
      document.body.classList.add('liquid-glass');
      if (liquidGlassToggle) liquidGlassToggle.classList.add('on');
    } else {
      document.body.classList.remove('liquid-glass');
      if (liquidGlassToggle) liquidGlassToggle.classList.remove('on');
    }
    try { localStorage.setItem('afl_liquid_glass', isActive ? '1' : '0'); } catch (e) {}
  }

  // Загрузка сохраненных настроек
  try {
    applyTheme(localStorage.getItem('afl_theme') || 'dark');
    applyLiquidGlass(localStorage.getItem('afl_liquid_glass') === '1');
  } catch (e) {
    applyTheme('dark');
  }

  // 4. Обработчик кликов
  document.addEventListener('click', (e) => {
    // Открытие/закрытие аккордеона Оформления
    if (themeToggleBtn && themeToggleBtn.contains(e.target)) {
      if (themeTopic) themeTopic.classList.toggle('open');
    }
    // Выбор темы
    const themeBtn = e.target.closest('.theme-btn-item');
    if (themeBtn && themeBtn.dataset.themeValue) {
      applyTheme(themeBtn.dataset.themeValue);
    }
    // Переключатель Liquid Glass
    if (liquidGlassToggle && e.target.closest('#liquidGlassToggle')) {
      applyLiquidGlass(!liquidGlassToggle.classList.contains('on'));
    }
  });
});

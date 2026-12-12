// theme.js

document.addEventListener('DOMContentLoaded', () => {
  // Список всех тем
  const THEMES = [
    { id: 'base', name: 'Базовая', color: 'linear-gradient(135deg, #0a0e0c, #4ade80)' },
    { id: 'light', name: 'Белая', color: 'linear-gradient(135deg, #f4f7f5, #22c55e)' },
    { id: 'dark', name: 'Чёрная', color: 'linear-gradient(135deg, #000000, #333)' },
    { id: 'ocean', name: 'Океан', color: 'linear-gradient(135deg, #0f172a, #38bdf8)' },
    { id: 'sunset', name: 'Закат', color: 'linear-gradient(135deg, #1a0b12, #f43f5e)' },
    { id: 'yellow', name: 'Жёлтая', color: 'linear-gradient(135deg, #1a1500, #facc15)' },
    { id: 'softpink', name: 'Нежно-розовая', color: 'linear-gradient(135deg, #1a0b12, #fbcfe8)' },
    { id: 'forest', name: 'Лесная', color: 'linear-gradient(135deg, #0a1a0a, #166534)' }
  ];

  const themeGrid = document.getElementById('themeGrid');
  const currentThemeName = document.getElementById('currentThemeName');
  const liquidGlassToggle = document.getElementById('liquidGlassToggle');
  const themeTopic = document.getElementById('themeTopic');
  const themeToggleBtn = document.getElementById('themeToggleBtn');

  // 1. Раскрытие аккордеона "Оформление"
  if (themeToggleBtn && themeTopic) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      themeTopic.classList.toggle('open');
    });
  }

  // 2. Отрисовка кружочков тем
  if (themeGrid) {
    THEMES.forEach(theme => {
      const btn = document.createElement('div');
      btn.className = 'theme-btn-item';
      btn.dataset.themeValue = theme.id;
      btn.innerHTML = `
        <div class="theme-circle" style="background: ${theme.color};"></div>
        <div class="theme-label">${theme.name}</div>
      `;
      btn.onclick = () => applyTheme(theme.id);
      themeGrid.appendChild(btn);
    });
  }

  // 3. Применение темы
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

  // 4. Liquid Glass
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

  if (liquidGlassToggle) {
    liquidGlassToggle.addEventListener('click', () => {
      applyLiquidGlass(!liquidGlassToggle.classList.contains('on'));
    });
    try {
      const isGlass = localStorage.getItem('afl_liquid_glass') === '1';
      applyLiquidGlass(isGlass);
    } catch (e) {}
  }

  // 5. Загрузка сохраненной темы при старте
  try {
    const savedTheme = localStorage.getItem('afl_theme') || 'base';
    applyTheme(savedTheme);
  } catch (e) {
    applyTheme('base');
  }
});

// Глобальная проверка темы (чтобы не мигало белым при загрузке)
(function() {
  try {
    const savedTheme = localStorage.getItem('afl_theme') || 'base';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const isGlass = localStorage.getItem('afl_liquid_glass') === '1';
    if (isGlass) document.body.classList.add('liquid-glass');
  } catch (e) {}
})();

document.addEventListener('DOMContentLoaded', () => {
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

  if (themeGrid) {
    THEMES.forEach(theme => {
      const btn = document.createElement('div');
      btn.className = 'theme-btn-item';
      btn.dataset.themeValue = theme.id;
      btn.innerHTML = `<div class="theme-circle" style="background: ${theme.color};"></div><div class="theme-label">${theme.name}</div>`;
      themeGrid.appendChild(btn);
    });
  }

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

  try {
    applyTheme(localStorage.getItem('afl_theme') || 'base');
    applyLiquidGlass(localStorage.getItem('afl_liquid_glass') === '1');
  } catch (e) {
    applyTheme('base');
  }

  // Ловим клики через pointerdown (срабатывает мгновенно)
  document.addEventListener('pointerdown', (e) => {
    if (e.target.closest('#themeToggleBtn')) {
      const themeTopic = document.getElementById('themeTopic');
      if (themeTopic) themeTopic.classList.toggle('open');
    }
    const themeBtn = e.target.closest('.theme-btn-item');
    if (themeBtn && themeBtn.dataset.themeValue) {
      applyTheme(themeBtn.dataset.themeValue);
    }
    if (liquidGlassToggle && e.target.closest('#liquidGlassToggle')) {
      applyLiquidGlass(!liquidGlassToggle.classList.contains('on'));
    }
  });
});

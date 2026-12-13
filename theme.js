(function() {
  // Список всех тем: [системное имя, отображаемое имя, цвет кружочка]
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

  const html = document.documentElement;
  const themeGrid = document.getElementById('themeGrid');
  const currentThemeName = document.getElementById('currentThemeName');
  const liquidGlassToggle = document.getElementById('liquidGlassToggle');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeTopic = document.getElementById('themeTopic');

  // Применение темы
  function applyTheme(themeId, themeName) {
    html.setAttribute('data-theme', themeId);
    localStorage.setItem('afl_theme', themeId);
    if (currentThemeName) currentThemeName.textContent = themeName;
    
    // Подсветка активного кружочка
    if (themeGrid) {
      themeGrid.querySelectorAll('.theme-btn-item').forEach(el => {
        el.classList.toggle('active', el.dataset.themeId === themeId);
      });
    }
  }

  // Загрузка сохраненной темы
  const savedTheme = localStorage.getItem('afl_theme') || 'dark';
  const themeObj = THEMES.find(t => t.id === savedTheme) || THEMES[0];
  applyTheme(themeObj.id, themeObj.name);

  // Генерация кнопок тем в профиле
  if (themeGrid) {
    THEMES.forEach(theme => {
      const btn = document.createElement('div');
      btn.className = 'theme-btn-item' + (theme.id === savedTheme ? ' active' : '');
      btn.dataset.themeId = theme.id;
      btn.innerHTML = `
        <div class="theme-circle" style="background: ${theme.color}"></div>
        <div class="theme-label">${theme.name}</div>
      `;
      btn.addEventListener('click', () => applyTheme(theme.id, theme.name));
      themeGrid.appendChild(btn);
    });
  }

  // Логика Liquid Glass
  function toggleGlass() {
    const isGlass = document.body.classList.toggle('liquid-glass');
    localStorage.setItem('afl_glass', isGlass ? 'on' : 'off');
    if (liquidGlassToggle) liquidGlassToggle.classList.toggle('on', isGlass);
  }

  if (localStorage.getItem('afl_glass') === 'on') {
    document.body.classList.add('liquid-glass');
    if (liquidGlassToggle) liquidGlassToggle.classList.add('on');
  }

  if (liquidGlassToggle) {
    liquidGlassToggle.addEventListener('click', toggleGlass);
  }

  // Аккордеон для блока тем
  if (themeToggleBtn && themeTopic) {
    themeToggleBtn.addEventListener('click', (e) => {
      e.preventDefault(); // Чтобы кнопка не отправляла форму
      themeTopic.classList.toggle('open');
    });
  }
})();

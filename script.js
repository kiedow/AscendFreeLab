// ==========================================
// ГЛОБАЛЬНАЯ СИСТЕМА ТЕМ И СТЕКЛА
// ==========================================
(function() {
  try {
    const savedTheme = localStorage.getItem('afl_theme') || 'base';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const isGlass = localStorage.getItem('afl_liquid_glass') === '1';
    if (isGlass) {
      document.body.classList.add('liquid-glass');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'base');
  }
})();

// ... (дальше твой существующий код)

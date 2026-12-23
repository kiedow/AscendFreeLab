/* ============================================================
   AFL — lang.js
   Словарь и применение переводов по data-i18n атрибутам.
   Ключ хранения: afl_lang ("ru" | "en")
   ============================================================ */
(function () {
  var DICT = {
    ru: {
      /* Навигация */
      "nav.home": "Главная",
      "nav.academy": "Академия",
      "nav.boneplay": "BonePlay",
      "nav.profile": "Профиль",
      "nav.settings": "Настройки",

      /* Общее */
      "common.open": "Открыть",
      "common.back": "Назад",
      "common.save": "Сохранить",
      "common.cancel": "Отмена",
      "common.yes": "Да",
      "common.no": "Нет",
      "common.on": "Вкл",
      "common.off": "Выкл",
      "common.version": "AFL v1.0 · Сделано с 🖤",

      /* Профиль */
      "profile.title": "Профиль",
      "profile.subtitle": "Твой аккаунт",
      "profile.status": "Активен",
      "profile.guest": "Гость",
      "profile.notg": "не в Telegram",
      "profile.id": "ID:",
      "profile.free.label": "AFL FREE",
      "profile.free.title": "Всё бесплатно. Навсегда.",
      "profile.free.text": "AFL — бесплатный сервис для тех, кто хочет прокачать себя. Без подписок, без платежей, без ограничений.",
      "profile.free.li1": "Академия — все гайды",
      "profile.free.li2": "BonePlay — игра",
      "profile.free.li3": "Профиль и сохранение прогресса",
      "profile.free.li4": "Обновления навсегда",
      "profile.free.quote": "Мы верим, что знания должны быть свободными.",
      "profile.settings.name": "Настройки",
      "profile.settings.desc": "Оформление, темы, Liquid Glass, анимации, интерфейс, язык и сброс.",

      /* Поддержка */
      "support.label": "ТЕХ ПОДДЕРЖКА",
      "support.title": "Есть вопрос, баг или идея?",
      "support.text": "Напиши нам — ответим. Обычно в течение 24 часов.",
      "support.btn": "Написать в поддержку",

      /* FAQ */
      "faq.label": "FAQ",
      "faq.q1": "Сервис платный?",
      "faq.a1": "Нет. AFL — полностью бесплатный сервис. Все гайды, игра BonePlay, профиль и все функции доступны каждому без подписок, платежей и ограничений.",
      "faq.q2": "Где найти гайды?",
      "faq.a2": "Все гайды находятся в разделе «Академия». Гайды сгруппированы по темам и добавляются постепенно.",
      "faq.q3": "Как сбросить прогресс в BonePlay?",
      "faq.a3": "Открой BonePlay, прокрути вниз — там будет кнопка «Сбросить прогресс». Она удалит весь прогресс. Если игра открыта из Telegram, прогресс сбросится и в облаке.",
      "faq.q4": "Что такое Roupe?",
      "faq.a4": "Roupe — кнопка в BonePlay. Появляется на ранге Gigachad. Сбрасывает весь прогресс, но даёт ×2 к урону навсегда. Повторный Roupe не складывается — максимум ×2.",
      "faq.q5": "Как поддержать проект?",
      "faq.a5": "AFL бесплатный и всегда будет таким. Если хочешь помочь — в профиле есть блок «Поддержать проект». Средства идут на хостинг, новые гайды и развитие.",
      "faq.q6": "Как связаться с автором?",
      "faq.a6": "Напиши в Тех поддержку — это личный Telegram автора: @AFLhelper. Отвечаем в порядке очереди.",
      "faq.q7": "Будет ли мобильное приложение?",
      "faq.a7": "Пока нет. Но AFL работает как Mini App в Telegram — открывай через @ascendfl_robot. Если появится финансирование — возможно, выпустим отдельное приложение.",
      "faq.q8": "Как часто выходят новые гайды?",
      "faq.a8": "По мере готовности. Следи за обновлениями в канале @ascendfl.",
      "faq.q9": "Безопасно ли использовать материалы?",
      "faq.a9": "Да. Все гайды основаны на здравом смысле, базовой гигиене и проверенных подходах к уходу за собой. Мы не пропагандируем опасные процедуры. Однако помни: любые серьезные изменения лучше обсуждать с врачом.",
      "faq.q10": "Мои данные в безопасности?",
      "faq.a10": "Да. Мы не собираем и не храним твои личные данные на своих серверах. Сайт работает внутри Telegram, поэтому мы получаем только базовую информацию из твоего профиля для отображения в профиле. Твой прогресс в игре сохраняется в облаке Telegram.",
      "faq.q11": "Что делать, если я нашел ошибку?",
      "faq.a11": "Если ты нашел битую ссылку, неточность в тексте или баг в игре BonePlay — обязательно напиши в поддержку. Опиши проблему как можно подробнее, приложи скриншот, если это возможно. Мы оперативно все исправим.",

      /* Поддержать / сообщество / о проекте */
      "donate.label": "ПОДДЕРЖАТЬ ПРОЕКТ",
      "donate.title": "Помочь AFL расти",
      "donate.text": "AFL бесплатный. Но если хочешь помочь проекту развиваться — можешь поддержать. Все средства идут на хостинг, новые гайды и функции.",
      "donate.stars": "Поддержать звёздами",
      "donate.crypto": "Поддержать криптой",
      "community.label": "СООБЩЕСТВО",
      "community.title": "Следи за обновлениями",
      "community.text": "Новые гайды, фишки, апдейты — всё в нашем канале.",
      "community.btn": "Канал @ascendfl",
      "about.label": "О ПРОЕКТЕ",
      "about.title": "AFL — Ascend Free Lab",
      "about.text1": "AFL — это бесплатная база знаний для тех, кто хочет прокачать себя: внешность, здоровье, мышление, присутствие.",
      "about.text2": "Только реальная информация, которая работает — если ты готов работать.",
      "footer.privacy": "Политика конфиденциальности",
      "footer.terms": "Пользовательское соглашение",
      "footer.support": "Поддержка",

      /* Настройки */
      "settings.title": "Настройки",
      "settings.subtitle": "Оформление и поведение приложения",
      "settings.theme.label": "ТЕМА",
      "settings.theme.title": "Выбери оформление",
      "settings.theme.text": "Тема применяется сразу и сохраняется на устройстве.",
      "settings.glass.label": "LIQUID GLASS",
      "settings.glass.title": "Стеклянный интерфейс",
      "settings.glass.text": "Сильное размытие и полупрозрачные поверхности. Может быть тяжело на слабых устройствах.",
      "settings.glass.name": "Liquid Glass",
      "settings.glass.sub": "Стеклянный интерфейс (сильное размытие)",
      "settings.anim.label": "АНИМАЦИИ",
      "settings.anim.animations": "Анимации",
      "settings.anim.animationsSub": "Тряска и всплывающий текст",
      "settings.anim.floating": "Всплывающий текст",
      "settings.anim.floatingSub": "«+урон» и «КРИТ» над персонажем",
      "settings.anim.shake": "Тряска аватара",
      "settings.anim.shakeSub": "Короткий шейк при SMASH",
      "settings.ui.label": "ИНТЕРФЕЙС",
      "settings.ui.lang": "Язык",
      "settings.ui.langSub": "Язык интерфейса",
      "settings.ui.fontSize": "Размер шрифта",
      "settings.ui.fontSizeSub": "S / M / L",
      "settings.ui.density": "Плотность",
      "settings.ui.densitySub": "Comfort / Compact / Ultra",
      "settings.ui.faqHide": "Скрывать FAQ в профиле",
      "settings.ui.faqHideSub": "Не показывать блок FAQ",
      "settings.ui.showVersion": "Показывать версию",
      "settings.ui.showVersionSub": "Строка версии в футере",
      "settings.ui.topbarMobile": "Верхняя панель на мобильных",
      "settings.ui.topbarMobileSub": "Показывать логотип AFL сверху",
      "settings.ui.pageFade": "Плавные переходы",
      "settings.ui.pageFadeSub": "Плавное появление страниц",
      "settings.ui.guideFont": "Шрифт в гайдах",
      "settings.ui.guideFontSub": "S / M / L только для гайдов",
      "settings.ui.guideWidth": "Ширина текста гайдов",
      "settings.ui.guideWidthSub": "640 / 760 / 900 px",
      "settings.ui.guideProgress": "Прогресс чтения гайда",
      "settings.ui.guideProgressSub": "Полоса прогресса сверху",
      "settings.ui.showCounts": "Счётчики гайдов",
      "settings.ui.showCountsSub": "Показывать число гайдов в темах",
      "settings.bp.label": "BONEPLAY",
      "settings.bp.showLb": "Лидерборд в игре",
      "settings.bp.showLbSub": "Показывать вкладку лидерборда",
      "settings.data.label": "ДАННЫЕ",
      "settings.data.export": "Экспорт настроек",
      "settings.data.exportSub": "Скопировать настройки в буфер",
      "settings.data.import": "Импорт настроек",
      "settings.data.importSub": "Вставить настройки из буфера",
      "settings.data.clear": "Очистить локальные данные",
      "settings.data.clearSub": "Сбросить всё localStorage (включая прогресс)",
      "settings.data.resetBp": "Сбросить прогресс BonePlay",
      "settings.data.resetBpSub": "Удалить сохранение игры",
      "settings.reset.label": "СБРОС",
      "settings.reset.title": "Вернуть всё как было",
      "settings.reset.text": "Сбросит все настройки: тему, Liquid Glass, анимации, интерфейс, язык. Прогресс BonePlay не трогается.",
      "settings.reset.btn": "Сбросить настройки",
      "settings.about.label": "О ПРИЛОЖЕНИИ",
      "settings.about.title": "AFL — Ascend Free Lab",
      "settings.about.version": "Версия",
      "settings.about.changelog": "Что нового",
      "settings.about.feedback": "Сообщить о баге",

      /* BonePlay (базовое) */
      "bp.title": "BonePlay",
      "bp.subtitle": "Smash. Grow. Ascend.",
      "bp.hits": "Удары",
      "bp.bm": "Bonemass",
      "bp.smash": "SMASH",
      "bp.hammers": "Молотки",
      "bp.buffs": "Баффы",
      "bp.quests": "Задания дня",
      "bp.leaderboard": "Лидерборд",
      "bp.reset": "Сбросить прогресс",
      "bp.roupe": "ROUPE",
      "bp.crit": "КРИТ",

      /* Что нового */
      "changelog.title": "Что нового",
      "changelog.v1": "v1.0 — первый релиз AFL: Академия, BonePlay, профиль, темы, Liquid Glass.",
      "changelog.v2": "v1.1 — настройки вынесены в отдельный экран, добавлен язык интерфейса, экспорт/импорт, плотность, размер шрифта.",
      "changelog.v3": "v1.2 — BonePlay: криты, ежедневные задания, лидерборд."
    },
    en: {
      "nav.home": "Home",
      "nav.academy": "Academy",
      "nav.boneplay": "BonePlay",
      "nav.profile": "Profile",
      "nav.settings": "Settings",

      "common.open": "Open",
      "common.back": "Back",
      "common.save": "Save",
      "common.cancel": "Cancel",
      "common.yes": "Yes",
      "common.no": "No",
      "common.on": "On",
      "common.off": "Off",
      "common.version": "AFL v1.0 · Made with 🖤",

      "profile.title": "Profile",
      "profile.subtitle": "Your account",
      "profile.status": "Active",
      "profile.guest": "Guest",
      "profile.notg": "not in Telegram",
      "profile.id": "ID:",
      "profile.free.label": "AFL FREE",
      "profile.free.title": "All free. Forever.",
      "profile.free.text": "AFL is a free service for those who want to improve themselves. No subscriptions, no payments, no limits.",
      "profile.free.li1": "Academy — all guides",
      "profile.free.li2": "BonePlay — game",
      "profile.free.li3": "Profile and progress saving",
      "profile.free.li4": "Updates forever",
      "profile.free.quote": "We believe knowledge should be free.",
      "profile.settings.name": "Settings",
      "profile.settings.desc": "Appearance, themes, Liquid Glass, animations, interface, language and reset.",

      "support.label": "SUPPORT",
      "support.title": "Question, bug or idea?",
      "support.text": "Write to us — we usually reply within 24 hours.",
      "support.btn": "Contact support",

      "faq.label": "FAQ",
      "faq.q1": "Is the service paid?",
      "faq.a1": "No. AFL is completely free. All guides, BonePlay, profile and features are available to everyone without subscriptions, payments or limits.",
      "faq.q2": "Where can I find the guides?",
      "faq.a2": "All guides are in the Academy section. They are grouped by topic and added gradually.",
      "faq.q3": "How to reset BonePlay progress?",
      "faq.a3": "Open BonePlay, scroll down — there is a 'Reset progress' button. It will delete all progress. If the game is opened from Telegram, progress is reset in the cloud too.",
      "faq.q4": "What is Roupe?",
      "faq.a4": "Roupe is a button in BonePlay. It appears at Gigachad rank. It resets all progress but grants a permanent x2 damage. A second Roupe does not stack — max x2.",
      "faq.q5": "How to support the project?",
      "faq.a5": "AFL is free and always will be. If you want to help — there is a 'Support the project' block in the profile. The funds go to hosting, new guides and features.",
      "faq.q6": "How to contact the author?",
      "faq.a6": "Write to Support — it's the author's personal Telegram: @AFLhelper. We reply in order.",
      "faq.q7": "Will there be a mobile app?",
      "faq.a7": "Not yet. But AFL works as a Telegram Mini App — open via @ascendfl_robot. If funding appears, we might release a standalone app.",
      "faq.q8": "How often are new guides released?",
      "faq.a8": "As they are ready. Follow the updates in the @ascendfl channel.",
      "faq.q9": "Is it safe to use the materials?",
      "faq.a9": "Yes. All guides are based on common sense, basic hygiene and proven self-care approaches. We do not promote dangerous procedures. However, any serious changes should be discussed with a doctor.",
      "faq.q10": "Is my data safe?",
      "faq.a10": "Yes. We do not collect or store your personal data on our servers. The site runs inside Telegram, so we only get basic profile info to display in your profile. Your game progress is stored in Telegram cloud.",
      "faq.q11": "What to do if I find a bug?",
      "faq.a11": "If you found a broken link, inaccuracy in text or a BonePlay bug — please write to support. Describe the issue as detailed as possible and attach a screenshot if you can. We will fix it promptly.",

      "donate.label": "SUPPORT THE PROJECT",
      "donate.title": "Help AFL grow",
      "donate.text": "AFL is free. But if you want to help the project grow — you can support it. All funds go to hosting, new guides and features.",
      "donate.stars": "Support with Stars",
      "donate.crypto": "Support with crypto",
      "community.label": "COMMUNITY",
      "community.title": "Follow the updates",
      "community.text": "New guides, tips, updates — all in our channel.",
      "community.btn": "Channel @ascendfl",
      "about.label": "ABOUT",
      "about.title": "AFL — Ascend Free Lab",
      "about.text1": "AFL is a free knowledge base for those who want to improve themselves: appearance, health, mindset, presence.",
      "about.text2": "Only real information that works — if you are ready to work.",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Service",
      "footer.support": "Support",

      "settings.title": "Settings",
      "settings.subtitle": "Appearance and app behavior",
      "settings.theme.label": "THEME",
      "settings.theme.title": "Choose appearance",
      "settings.theme.text": "The theme is applied immediately and saved on the device.",
      "settings.glass.label": "LIQUID GLASS",
      "settings.glass.title": "Glass interface",
      "settings.glass.text": "Strong blur and translucent surfaces. May be heavy on low-end devices.",
      "settings.glass.name": "Liquid Glass",
      "settings.glass.sub": "Glass interface (strong blur)",
      "settings.anim.label": "ANIMATIONS",
      "settings.anim.animations": "Animations",
      "settings.anim.animationsSub": "Shake and floating text",
      "settings.anim.floating": "Floating text",
      "settings.anim.floatingSub": "'+damage' and 'CRIT' above the character",
      "settings.anim.shake": "Avatar shake",
      "settings.anim.shakeSub": "Short shake on SMASH",
      "settings.ui.label": "INTERFACE",
      "settings.ui.lang": "Language",
      "settings.ui.langSub": "Interface language",
      "settings.ui.fontSize": "Font size",
      "settings.ui.fontSizeSub": "S / M / L",
      "settings.ui.density": "Density",
      "settings.ui.densitySub": "Comfort / Compact / Ultra",
      "settings.ui.faqHide": "Hide FAQ in profile",
      "settings.ui.faqHideSub": "Do not show the FAQ block",
      "settings.ui.showVersion": "Show version",
      "settings.ui.showVersionSub": "Version line in footer",
      "settings.ui.topbarMobile": "Top bar on mobile",
      "settings.ui.topbarMobileSub": "Show AFL logo at the top",
      "settings.ui.pageFade": "Smooth transitions",
      "settings.ui.pageFadeSub": "Smooth page appearance",
      "settings.ui.guideFont": "Guide font size",
      "settings.ui.guideFontSub": "S / M / L for guides only",
      "settings.ui.guideWidth": "Guide text width",
      "settings.ui.guideWidthSub": "640 / 760 / 900 px",
      "settings.ui.guideProgress": "Reading progress",
      "settings.ui.guideProgressSub": "Progress bar on top",
      "settings.ui.showCounts": "Guide counters",
      "settings.ui.showCountsSub": "Show number of guides in topics",
      "settings.bp.label": "BONEPLAY",
      "settings.bp.showLb": "Leaderboard in game",
      "settings.bp.showLbSub": "Show leaderboard tab",
      "settings.data.label": "DATA",
      "settings.data.export": "Export settings",
      "settings.data.exportSub": "Copy settings to clipboard",
      "settings.data.import": "Import settings",
      "settings.data.importSub": "Paste settings from clipboard",
      "settings.data.clear": "Clear local data",
      "settings.data.clearSub": "Reset all localStorage (including progress)",
      "settings.data.resetBp": "Reset BonePlay progress",
      "settings.data.resetBpSub": "Delete game save",
      "settings.reset.label": "RESET",
      "settings.reset.title": "Back to defaults",
      "settings.reset.text": "Resets all settings: theme, Liquid Glass, animations, interface, language. BonePlay progress is not affected.",
      "settings.reset.btn": "Reset settings",
      "settings.about.label": "ABOUT APP",
      "settings.about.title": "AFL — Ascend Free Lab",
      "settings.about.version": "Version",
      "settings.about.changelog": "What's new",
      "settings.about.feedback": "Report a bug",

      "bp.title": "BonePlay",
      "bp.subtitle": "Smash. Grow. Ascend.",
      "bp.hits": "Hits",
      "bp.bm": "Bonemass",
      "bp.smash": "SMASH",
      "bp.hammers": "Hammers",
      "bp.buffs": "Buffs",
      "bp.quests": "Daily quests",
      "bp.leaderboard": "Leaderboard",
      "bp.reset": "Reset progress",
      "bp.roupe": "ROUPE",
      "bp.crit": "CRIT",

      "changelog.title": "What's new",
      "changelog.v1": "v1.0 — first AFL release: Academy, BonePlay, profile, themes, Liquid Glass.",
      "changelog.v2": "v1.1 — settings moved to a separate screen, interface language, export/import, density, font size.",
      "changelog.v3": "v1.2 — BonePlay: crits, daily quests, leaderboard."
    }
  };

  function getLang() {
    try {
      var v = localStorage.getItem('afl_lang');
      if (v === 'en' || v === 'ru') return v;
    } catch (e) {}
    return 'ru';
  }

  function applyLang(lang) {
    var l = (lang === 'en') ? 'en' : 'ru';
    document.documentElement.setAttribute('lang', l);
    var dict = DICT[l] || DICT.ru;
    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      var val = dict[key];
      if (val === undefined) return;
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) {
        el.setAttribute(attr, val);
      } else {
        el.textContent = val;
      }
    });
    /* placeholder variant: data-i18n-placeholder="key" */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = dict[key];
      if (val !== undefined) el.setAttribute('placeholder', val);
    });
  }

  function setLang(lang) {
    var l = (lang === 'en') ? 'en' : 'ru';
    try { localStorage.setItem('afl_lang', l); } catch (e) {}
    applyLang(l);
  }

  window.AFLLang = {
    get: getLang,
    set: setLang,
    apply: applyLang,
    dict: DICT
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { applyLang(getLang()); });
  } else {
    applyLang(getLang());
  }
})();

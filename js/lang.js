/* Переключатель RO / RU. Тексты обоих языков уже в разметке (.t-ro / .t-ru),
   скрипт только меняет атрибут на <html>. Принимает только "ro" или "ru". */
(function () {
  'use strict';
  var root = document.documentElement, KEY = 'concept-lang';
  var buttons = document.querySelectorAll('[data-set-lang]');
  function set(lang) {
    if (lang !== 'ru' && lang !== 'ro') lang = 'ro';
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-set-lang') === lang ? 'true' : 'false'); });
    try { localStorage.setItem(KEY, lang); } catch (e) { /* без памяти тоже работает */ }
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
  set(saved === 'ru' ? 'ru' : 'ro');
  buttons.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-set-lang')); }); });

  // появление блоков при прокрутке (без него всё видно сразу)
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('reveal-on');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  }
})();

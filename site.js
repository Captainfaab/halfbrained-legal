// Language switch (DE/EN). No cookies, no storage, no network requests:
// the language comes from ?lang=de|en, otherwise from the browser language.
// Without JavaScript, both languages are shown one after the other.
(function () {
  var root = document.documentElement;

  function initialLang() {
    var m = /[?&]lang=(de|en)\b/.exec(location.search);
    if (m) return m[1];
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return nav.toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
  }

  function apply(lang, updateUrl) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    if (!document.body) return;
    // Keep the language when following internal links.
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      if (/^(mailto:|https?:|#)/.test(href)) continue;
      links[i].setAttribute('href', href.replace(/\?.*$/, '') + '?lang=' + lang);
    }
    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].setAttribute('aria-pressed', String(buttons[j].getAttribute('data-set-lang') === lang));
    }
    if (updateUrl && history.replaceState) {
      history.replaceState(null, '', location.pathname + '?lang=' + lang + location.hash);
    }
  }

  var lang = initialLang();
  apply(lang, false);

  document.addEventListener('DOMContentLoaded', function () {
    apply(lang, false);
    document.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('[data-set-lang]');
      if (!btn) return;
      lang = btn.getAttribute('data-set-lang');
      apply(lang, true);
    });
  });
})();

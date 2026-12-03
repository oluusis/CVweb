// CZ / EN switch + reveal on scroll. Czech is the default markup; English lives in data-en / data-en-alt.
(function () {
    document.documentElement.classList.add('js');

    var nodes = document.querySelectorAll('[data-en]');
    var imgs = document.querySelectorAll('[data-en-alt]');
    var buttons = document.querySelectorAll('.lang button');
    var titles = {
        cs: document.title,
        en: 'Oliver Hruban | app, backend and AI developer | Prague'
    };

    nodes.forEach(function (el) { el.setAttribute('data-cs', el.innerHTML); });
    imgs.forEach(function (el) { el.setAttribute('data-cs-alt', el.getAttribute('alt')); });

    function setLang(lang) {
        var en = lang === 'en';
        nodes.forEach(function (el) { el.innerHTML = en ? el.getAttribute('data-en') : el.getAttribute('data-cs'); });
        imgs.forEach(function (el) { el.setAttribute('alt', en ? el.getAttribute('data-en-alt') : el.getAttribute('data-cs-alt')); });
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
        document.documentElement.lang = lang;
        document.title = titles[lang];
        try { localStorage.setItem('lang', lang); } catch (e) { }
    }

    buttons.forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.dataset.lang); });
    });

    var wanted = new URLSearchParams(location.search).get('lang');
    if (!wanted) { try { wanted = localStorage.getItem('lang'); } catch (e) { } }
    if (!wanted) { wanted = /^(cs|sk)/i.test(navigator.language || '') ? 'cs' : 'en'; }
    if (wanted === 'en') { setLang('en'); }

    // reveal on scroll
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.1 });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add('in'); });
    }
})();

// CZ / EN switch + reveal on scroll. Czech is the default markup; English lives in data-en / data-en-alt.
(function () {
    document.documentElement.classList.add('js');

    var nodes = document.querySelectorAll('[data-en]');
    var imgs = document.querySelectorAll('[data-en-alt]');
    var labels = document.querySelectorAll('[data-en-label]');
    var hrefs = document.querySelectorAll('[data-en-href]');
    var buttons = document.querySelectorAll('.lang button');
    var titles = {
        cs: document.title,
        en: 'Oliver Hruban | Senior full-stack developer & software architect'
    };

    nodes.forEach(function (el) { el.setAttribute('data-cs', el.innerHTML); });
    labels.forEach(function (el) { el.setAttribute('data-cs-label', el.getAttribute('aria-label')); });
    hrefs.forEach(function (el) { el.setAttribute('data-cs-href', el.getAttribute('href')); });
    imgs.forEach(function (el) { el.setAttribute('data-cs-alt', el.getAttribute('alt')); });

    function setLang(lang, remember) {
        var en = lang === 'en';
        nodes.forEach(function (el) { el.innerHTML = en ? el.getAttribute('data-en') : el.getAttribute('data-cs'); });
        imgs.forEach(function (el) { el.setAttribute('alt', en ? el.getAttribute('data-en-alt') : el.getAttribute('data-cs-alt')); });
        hrefs.forEach(function (el) { el.setAttribute('href', en ? el.getAttribute('data-en-href') : el.getAttribute('data-cs-href')); });
        labels.forEach(function (el) { el.setAttribute('aria-label', en ? el.getAttribute('data-en-label') : el.getAttribute('data-cs-label')); });
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
        document.documentElement.lang = lang;
        document.title = titles[lang];
        if (remember) { try { localStorage.setItem('lang', lang); } catch (e) { } }
    }

    buttons.forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.dataset.lang, true); });
    });

    var wanted = new URLSearchParams(location.search).get('lang');
    if (!wanted) { try { wanted = localStorage.getItem('lang'); } catch (e) { } }
    if (!wanted) {
        // first browser language we support wins; Slovak readers get Czech
        var prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
        for (var i = 0; i < prefs.length && !wanted; i++) {
            var code = String(prefs[i]).toLowerCase().slice(0, 2);
            if (code === 'cs' || code === 'sk') { wanted = 'cs'; }
            else if (code === 'en') { wanted = 'en'; }
        }
        if (!wanted) { wanted = 'en'; }
    }
    if (wanted === 'en') { setLang('en'); }

    // email links: copy the address too, because mailto: opens nothing when no mail app is set up
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var toastTimer;
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
        a.addEventListener('click', function () {
            var addr = a.getAttribute('href').slice(7).split('?')[0];
            if (!navigator.clipboard || !navigator.clipboard.writeText) { return; }
            navigator.clipboard.writeText(addr).then(function () {
                var en = document.documentElement.lang === 'en';
                toast.textContent = (en ? 'Copied: ' : 'Zkopírováno: ') + addr;
                toast.classList.add('show');
                clearTimeout(toastTimer);
                toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2500);
            }, function () { });
        });
    });

    // reveal on scroll. Items already on screen show at once, everything shows after 1.5 s at the latest.
    var items = document.querySelectorAll('.reveal');
    function showAll() { items.forEach(function (el) { el.classList.add('in'); }); }
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
        }, { threshold: 0.1 });
        items.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add('in'); } else { io.observe(el); }
        });
        setTimeout(showAll, 1500);
    } else {
        showAll();
    }
})();

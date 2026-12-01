// Home page enhancements. The page is fully readable without this file.
(function () {
    var root = document.documentElement;
    var THEME_KEY = 'ak-portfolio-theme';
    var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

    if (window.self !== window.top) root.classList.add('framed');

    // Theme
    var themeButton = document.querySelector('[data-theme-toggle]');
    function isDark() {
        return root.dataset.theme
            ? root.dataset.theme === 'dark'
            : matchMedia('(prefers-color-scheme: dark)').matches;
    }
    function labelTheme() {
        var next = isDark() ? 'Light' : 'Dark';
        themeButton.textContent = next + ' mode';
    }
    themeButton.addEventListener('click', function () {
        root.dataset.theme = isDark() ? 'light' : 'dark';
        try { localStorage.setItem(THEME_KEY, root.dataset.theme); } catch (e) { /* private window */ }
        labelTheme();
    });
    labelTheme();

    // Menu on narrow screens
    var menuButton = document.querySelector('.menu-btn');
    var nav = document.querySelector('.site-nav');
    function setMenu(open) {
        nav.classList.toggle('open', open);
        menuButton.setAttribute('aria-expanded', String(open));
        menuButton.textContent = open ? 'Close' : 'Menu';
    }
    menuButton.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); }
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.site-head')) setMenu(false);
    });

    // Pipeline stage picker
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.span-btn'));
    var stages = buttons.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); });
    function pick(index, animate) {
        buttons.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === index)); });
        stages.forEach(function (s, i) { s.hidden = i !== index; });
        if (animate && !reduceMotion.matches) {
            var shown = stages[index];
            shown.classList.add('fade-from');
            void shown.offsetWidth; // commit the start state so the transition runs
            shown.classList.remove('fade-from');
        }
    }
    buttons.forEach(function (b, i) {
        // e.detail is 0 for keyboard presses, which get no animation
        b.addEventListener('click', function (e) { pick(i, e.detail > 0); });
    });
    pick(0, false);

    // Proof chart: once, each "after" bar shrinks from its "before" length.
    // The start frame is held from load, so the final length never flashes first.
    if ('IntersectionObserver' in window && !reduceMotion.matches && Element.prototype.animate) {
        document.querySelectorAll('.proof .row').forEach(function (row, i) {
            var afterBar = row.querySelector('.is-after i');
            var afterWidth = afterBar.getBoundingClientRect().width;
            // No layout yet (hidden preview frame in the IDE view): keep the final bars, no animation.
            if (!afterWidth) return;
            var ratio = row.querySelector('.is-before i').getBoundingClientRect().width / afterWidth;
            var timing = { duration: 900, delay: 250 + i * 80, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'backwards' };
            var animations = [
                afterBar.animate([{ transform: 'scaleX(' + ratio + ')' }, { transform: 'scaleX(1)' }], timing),
                row.querySelector('.is-after b').animate([{ opacity: 0 }, { opacity: 0, offset: .75 }, { opacity: 1 }], timing)
            ];
            animations.forEach(function (a) { a.pause(); });
            var seen = new IntersectionObserver(function (entries) {
                if (!entries[0].isIntersecting) return;
                seen.disconnect();
                animations.forEach(function (a) { a.play(); });
            }, { threshold: 1 });
            seen.observe(row);
            window.addEventListener('beforeprint', function () { animations.forEach(function (a) { a.finish(); }); });
        });
    }

    // Local time in Jaipur
    var clock = document.getElementById('clock');
    function tick() {
        try {
            clock.textContent = ' · ' + new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
        } catch (e) { clock.textContent = ''; }
    }
    tick();
    setInterval(tick, 30000);

    // Contact form opens a ready-written draft in the visitor's mail app
    var form = document.getElementById('contact-form');
    var sent = document.getElementById('contact-sent');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var data = new FormData(form);
        var subject = 'Portfolio enquiry from ' + data.get('name');
        var body = data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')';
        window.location.href = 'mailto:abhinay2003kalkhanday@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        form.hidden = true;
        sent.hidden = false;
        sent.focus();
    });
    document.getElementById('contact-again').addEventListener('click', function () {
        sent.hidden = true;
        form.hidden = false;
        form.querySelector('input').focus();
    });
})();

// One section at a time: the hero stays, the chosen section shows under the tab bar.
(function () {
    const ids = ['about', 'projects', 'publications', 'awards', 'experience', 'skills', 'contact'];
    const buttons = document.querySelectorAll('#tabbar button');
    const tabbar = document.getElementById('tabbar');

    function show(id, scroll) {
        if (!ids.includes(id)) id = 'about';
        ids.forEach(x => document.getElementById(x).classList.toggle('tab-hidden', x !== id));
        buttons.forEach(b => b.classList.toggle('on', b.dataset.tab === id));
        document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
        if (history.replaceState) history.replaceState(null, '', '#' + id);
        if (scroll) window.scrollTo({ top: tabbar.offsetTop - 70, behavior: 'smooth' });
    }

    buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.tab, true)));

    // Top nav and hero buttons use the same tabs.
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        const id = a.getAttribute('href').slice(1);
        if (!ids.includes(id)) return;
        a.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); show(id, true); }, true);
    });

    const start = location.hash.slice(1);
    show(ids.includes(start) ? start : 'about', ids.includes(start));
})();

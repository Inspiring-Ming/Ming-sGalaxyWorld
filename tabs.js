// Views: the hero is the home view; each section opens on its own under the top bar.
(function () {
    const ids = ['hero', 'projects', 'publications', 'awards', 'contact'];
    const navLinks = document.querySelectorAll('.nav-links a');

    function show(id) {
        if (!ids.includes(id)) id = 'hero';
        ids.forEach(x => {
            const el = document.getElementById(x);
            el.classList.toggle('view-hidden', x !== id);
            el.classList.toggle('view-on', x === id && x !== 'hero');
        });
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
        document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
        if (history.replaceState) history.replaceState(null, '', id === 'hero' ? location.pathname : '#' + id);
        window.scrollTo({ top: 0 });
        const menu = document.querySelector('.nav-links');
        if (menu) menu.classList.remove('active');
    }

    document.addEventListener('click', e => {
        const a = e.target.closest('a[href^="#"]');
        if (!a) return;
        const id = a.getAttribute('href').slice(1);
        if (!ids.includes(id)) return;
        e.preventDefault();
        show(id);
    });

    window.addEventListener('hashchange', () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
})();

// Project filter
(function () {
    const bar = document.querySelector('.filter-bar');
    if (!bar) return;
    bar.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        bar.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        const f = b.dataset.f;
        document.querySelectorAll('.project-card').forEach(c => {
            const cat = c.dataset.cat || 'all';
            c.classList.toggle('f-hidden', !(f === 'all' || cat === f || cat === 'all'));
        });
    });
})();

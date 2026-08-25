document.addEventListener('DOMContentLoaded', function () {
    const placeholder = document.getElementById('header-placeholder');

    fetch('/header.html')
        .then(function (response) {
            if (!response.ok) throw new Error('Failed to load header');
            return response.text();
        })
        .then(function (data) {
            placeholder.innerHTML = data;
            setupNavigation();
        })
        .catch(function (error) {
            console.error('Error loading header:', error);
            if (placeholder) {
                placeholder.innerHTML = '<header class="site-header"><div class="site-header__inner"><a class="site-brand" href="/index.html"><span class="site-brand__mark">ZH</span><span class="site-brand__words"><strong>zhonghua</strong><small>student project / unofficial</small></span></a></div></header>';
            }
        });

    function setupNavigation() {
        let currentPath = window.location.pathname.split('/').pop() || 'index.html';
        if (currentPath === 'index' || currentPath === 'about' || currentPath === 'timetable' || currentPath === 'cca' || currentPath === 'achievements' || currentPath === 'znotes' || currentPath === 'zportal') {
            currentPath += '.html';
        }
        const links = document.querySelectorAll('.nav-link');

        links.forEach(function (link) {
            const linkPath = link.getAttribute('href').replace(/^\//, '');
            const isCurrent = linkPath === currentPath;
            link.classList.toggle('active', isCurrent);
            if (isCurrent) link.setAttribute('aria-current', 'page');
        });

        const menuButton = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (!menuButton || !mobileMenu) return;

        menuButton.addEventListener('click', function () {
            const isOpen = mobileMenu.classList.toggle('open');
            menuButton.setAttribute('aria-expanded', String(isOpen));
            menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
        });

        mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                mobileMenu.classList.remove('open');
                menuButton.setAttribute('aria-expanded', 'false');
                menuButton.setAttribute('aria-label', 'Open navigation');
            });
        });
    }
});

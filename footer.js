document.addEventListener('DOMContentLoaded', function () {
    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) {
        fetch('/footer.html')
            .then(function (response) {
                if (!response.ok) throw new Error('Failed to load footer');
                return response.text();
            })
            .then(function (data) {
                placeholder.outerHTML = data;
            })
            .catch(function (error) {
                console.error('Error loading footer:', error);
                placeholder.innerHTML = '<footer class="site-footer"><div class="site-footer__inner"><p>Student project / unofficial</p></div></footer>';
            });
    }

    const button = document.createElement('button');
    button.className = 'back-to-top';
    button.type = 'button';
    button.setAttribute('aria-label', 'Back to top');
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v14" /></svg>';
    document.body.appendChild(button);

    window.addEventListener('scroll', function () {
        button.classList.toggle('is-visible', window.scrollY > 320);
    });
    button.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

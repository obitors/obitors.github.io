(function () {
    var b = document.querySelector('.burger'), m = document.getElementById('menu');
    if (b && m) b.addEventListener('click', function () {
        var open = m.classList.toggle('open');
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // image lightbox
    var imgs = Array.prototype.slice.call(document.querySelectorAll('.gal img, .masonry img, .prose img'));
    if (imgs.length) {
        var lb = document.createElement('div'), i = 0;
        lb.className = 'lb';
        lb.innerHTML = '<button class="x" type="button" aria-label="Close">&times;</button><button class="prev" type="button" aria-label="Previous">&lsaquo;</button><img alt=""><button class="nxt" type="button" aria-label="Next">&rsaquo;</button>';
        document.body.appendChild(lb);
        var big = lb.querySelector('img');
        var show = function (n) { i = (n + imgs.length) % imgs.length; big.src = imgs[i].currentSrc || imgs[i].src; big.alt = imgs[i].alt; lb.classList.add('open'); };
        var close = function () { lb.classList.remove('open'); };
        imgs.forEach(function (im, n) { im.addEventListener('click', function () { show(n); }); });
        lb.addEventListener('click', function (e) {
            if (e.target.classList.contains('prev')) show(i - 1);
            else if (e.target.classList.contains('nxt')) show(i + 1);
            else close();
        });
        document.addEventListener('keydown', function (e) {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowLeft') show(i - 1);
            if (e.key === 'ArrowRight') show(i + 1);
        });
    }

    // contact form
    var f = document.getElementById('gform');
    if (f) f.addEventListener('submit', function (e) {
        e.preventDefault();
        var s = f.querySelector('.status'), btn = f.querySelector('button');
        btn.disabled = true; s.textContent = 'Sending...';
        fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' }).then(function () {
            f.reset(); s.textContent = 'Thanks for getting in touch. I will reply soon.';
        }).catch(function () {
            s.textContent = 'That did not send. Please email ashutosh@obitors.com instead.';
        }).then(function () { btn.disabled = false; });
    });
})();

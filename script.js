/* daishi creativeworks — Main Script */
(() => {
    'use strict';

    // Custom Cursor (desktop only)
    const cursor = document.getElementById('cursor');
    if (cursor && window.matchMedia('(hover: hover)').matches) {
        let mx = -100, my = -100;
        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cursor.style.left = mx + 'px';
            cursor.style.top  = my + 'px';
        });
        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
        });
    }

    // Navbar scroll effect
    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Mobile menu
    const burger = document.getElementById('nav-burger');
    const navLinks = document.getElementById('nav-links');
    if (burger && navLinks) {
        burger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('is-open');
            burger.classList.toggle('open', open);
            document.body.style.overflow = open ? 'hidden' : '';
        });
        // Close on link click
        navLinks.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('is-open');
                burger.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // Hero reveal (run on load)
    const triggerHeroReveal = () => {
        document.querySelectorAll('.js-reveal').forEach(el => {
            el.classList.add('is-visible');
        });
    };
    if (document.readyState === 'complete') {
        setTimeout(triggerHeroReveal, 100);
    } else {
        window.addEventListener('load', () => setTimeout(triggerHeroReveal, 100));
    }

    // Scroll fade-in via IntersectionObserver
    const fadeEls = document.querySelectorAll('.js-fade');
    if (fadeEls.length) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        fadeEls.forEach(el => io.observe(el));
    }

})();

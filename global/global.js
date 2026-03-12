 document.addEventListener('DOMContentLoaded', () => {
    // ─── CONFIG ───────────────────────────────────────────────
    const NAVBAR = '.navbar';
    const HERO_THRESHOLD = 80; // px from top to consider "back at hero"
    // ──────────────────────────────────────────────────────────

    const isHome = window.location.pathname === '/'
                || window.location.pathname === '/index';

    let lastScrollY  = 0;
    let hidden       = false;
    let atFullHeight = isHome;

    // ── INITIAL STATE ──────────────────────────────────────────
    if (isHome) {
        gsap.set(NAVBAR, { yPercent: 0 });
    } else {
        gsap.set(NAVBAR, { yPercent: -50 });
        atFullHeight = false;
    }

    // ── SCROLL HANDLER ─────────────────────────────────────────
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const scrollingDown  = currentScrollY > lastScrollY;
        const scrollingUp    = currentScrollY < lastScrollY;

        // Back at hero (home only) → restore full navbar
        if (isHome && scrollingUp && currentScrollY <= HERO_THRESHOLD) {
        hidden       = false;
        atFullHeight = true;
        gsap.to(NAVBAR, {
            yPercent: 0,
            duration: 0.45,
            ease: 'power2.out'
        });
        lastScrollY = currentScrollY;
        return;
        }

        // Scrolling DOWN → hide navbar fully
        if (scrollingDown && !hidden && currentScrollY > HERO_THRESHOLD) {
        hidden = true;
        gsap.to(NAVBAR, {
            yPercent: -100,
            duration: 0.4,
            ease: 'power2.inOut'
        });
        }

        // Scrolling UP → return to 80%
        if (scrollingUp && hidden) {
        hidden = false;

        if (atFullHeight) {
            atFullHeight = false;
        }

        gsap.to(NAVBAR, {
            yPercent: -50,
            duration: 0.45,
            ease: 'power2.out'
        });
        }

        lastScrollY = currentScrollY;
    });
});
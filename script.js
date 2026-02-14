// Smooth scroll reveal animations
document.addEventListener('DOMContentLoaded', function () {

    // ===========================
    // INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
    // ===========================
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeInObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: stop observing after animation (one-time animation)
                // fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and animated elements
    const animatedElements = document.querySelectorAll(
        '.sede-card, .disciplina-card, .plan-card, .galeria-item, .fade-in-section, .fade-in-up'
    );

    animatedElements.forEach(el => {
        fadeInObserver.observe(el);
    });

    // Observe section titles and descriptions
    const sectionHeaders = document.querySelectorAll(
        '.section-subtitle, .section-title, .section-description'
    );

    sectionHeaders.forEach(el => {
        el.classList.add('fade-in-up');
        fadeInObserver.observe(el);
    });

    // ===========================
    // HEADER SCROLL EFFECT
    // ===========================
    let lastScroll = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = 'none';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        }

        lastScroll = currentScroll;
    });

    // ===========================
    // SMOOTH SCROLL FOR NAVIGATION
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===========================
    // ACTIVE NAVIGATION STATE
    // ===========================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    window.addEventListener('scroll', function () {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // ===========================
    // PARALLAX EFFECT FOR HERO
    // ===========================
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function () {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.3;
            hero.style.transform = `translateY(${parallax}px)`;
        });
    }

    // ===========================
    // COUNTER ANIMATION FOR PRICES
    // ===========================
    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString('es-AR');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString('es-AR');
            }
        }, 20);
    };

    // Observe price elements
    const priceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const amount = entry.target.textContent.replace(/[^0-9]/g, '');
                entry.target.classList.add('animated');
                animateCounter(entry.target, parseInt(amount));
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.amount').forEach(el => {
        priceObserver.observe(el);
    });

    // ===========================
    // MOBILE MENU (FUTURE ENHANCEMENT)
    // ===========================
    const createMobileMenu = () => {
        if (window.innerWidth <= 768) {
            const nav = document.querySelector('nav');
            if (nav && !document.querySelector('.mobile-menu-toggle')) {
                const toggle = document.createElement('button');
                toggle.className = 'mobile-menu-toggle';
                toggle.innerHTML = '☰';
                toggle.style.cssText = `
                    background: none;
                    border: none;
                    color: var(--gold);
                    font-size: 1.5rem;
                    cursor: pointer;
                    display: none;
                `;

                if (window.innerWidth <= 768) {
                    toggle.style.display = 'block';
                }

                document.querySelector('.container-header').prepend(toggle);

                toggle.addEventListener('click', () => {
                    nav.classList.toggle('active');
                });
            }
        }
    };

    window.addEventListener('resize', createMobileMenu);
    createMobileMenu();
});

// ===========================
// PAGE LOAD ANIMATION
// ===========================
window.addEventListener('load', function () {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

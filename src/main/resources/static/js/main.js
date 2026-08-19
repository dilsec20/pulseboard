/* ═══════════════════════════════════════════════════════
   PULSEBOARD — Interactions & Behavior
   Dark mode, scroll reveal, pulse chart, easter egg
   ═══════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ───────────────────────────────────
       DOM References
       ─────────────────────────────────── */
    const html = document.documentElement;
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const themeToggle = document.getElementById('theme-toggle');
    const pulseChart = document.getElementById('pulse-chart');
    const confettiCanvas = document.getElementById('confetti-canvas');

    /* ───────────────────────────────────
       1. DARK MODE
       Persists via localStorage, respects
       system preference on first visit.
       ─────────────────────────────────── */
    function getPreferredTheme() {
        const stored = localStorage.getItem('pulseboard-theme');
        if (stored) return stored;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('pulseboard-theme', theme);
    }

    // Initialize theme immediately (no flash)
    applyTheme(getPreferredTheme());

    themeToggle.addEventListener('click', function () {
        const current = html.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Listen for system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem('pulseboard-theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });


    /* ───────────────────────────────────
       2. NAVBAR — Scroll behavior
       ─────────────────────────────────── */
    let lastScroll = 0;

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY;
        if (scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    }, { passive: true });


    /* ───────────────────────────────────
       3. MOBILE NAV TOGGLE
       ─────────────────────────────────── */
    navToggle.addEventListener('click', function () {
        const isActive = navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', isActive);

        // Prevent body scroll when menu is open
        document.body.style.overflow = isActive ? 'hidden' : '';
    });

    // Close mobile nav when a link is clicked
    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });


    /* ───────────────────────────────────
       4. SMOOTH SCROLL for anchor links
       ─────────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });


    /* ───────────────────────────────────
       5. SCROLL REVEAL (IntersectionObserver)
       One clean fade-up animation that
       earns its keep.
       ─────────────────────────────────── */
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('[data-reveal]');

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry, index) {
                    if (entry.isIntersecting) {
                        // Stagger delay for sibling elements
                        const siblings = entry.target.parentElement.querySelectorAll('[data-reveal]');
                        let siblingIndex = 0;
                        siblings.forEach(function (el, i) {
                            if (el === entry.target) siblingIndex = i;
                        });

                        setTimeout(function () {
                            entry.target.classList.add('revealed');
                        }, siblingIndex * 100);

                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px'
            });

            revealElements.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            // Fallback: show everything
            revealElements.forEach(function (el) {
                el.classList.add('revealed');
            });
        }
    }


    /* ───────────────────────────────────
       6. PULSE CHART — Animated bar chart
       Simulates team activity throughout
       the day. Bars animate on load and
       pulse periodically.
       ─────────────────────────────────── */
    const pulseData = [25, 45, 70, 85, 55, 40, 75, 90, 60]; // 9am–5pm
    let pulseAnimated = false;

    function buildPulseChart() {
        if (!pulseChart) return;

        pulseChart.innerHTML = '';
        pulseData.forEach(function (value, i) {
            const bar = document.createElement('div');
            bar.className = 'pulse-bar';
            bar.style.height = '4px'; // Start collapsed
            bar.setAttribute('data-value', value);
            bar.setAttribute('title', value + '% activity');
            pulseChart.appendChild(bar);
        });
    }

    function animatePulseChart() {
        if (pulseAnimated) return;
        pulseAnimated = true;

        const bars = pulseChart.querySelectorAll('.pulse-bar');
        bars.forEach(function (bar, i) {
            setTimeout(function () {
                bar.style.height = bar.getAttribute('data-value') + '%';
            }, i * 80);
        });
    }

    // Subtle periodic pulse effect
    function startPulseCycle() {
        setInterval(function () {
            const bars = pulseChart.querySelectorAll('.pulse-bar');
            bars.forEach(function (bar) {
                const base = parseInt(bar.getAttribute('data-value'));
                const variance = Math.floor(Math.random() * 10) - 5;
                const newVal = Math.max(10, Math.min(100, base + variance));
                bar.style.height = newVal + '%';
            });
        }, 4000);
    }

    // Observe the chart section to trigger animation
    function observePulseChart() {
        if (!pulseChart || !('IntersectionObserver' in window)) {
            animatePulseChart();
            startPulseCycle();
            return;
        }

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    animatePulseChart();
                    startPulseCycle();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(pulseChart);
    }


    /* ───────────────────────────────────
       7. ANIMATED COUNTERS (stats)
       ─────────────────────────────────── */
    function animateCounter(element, target, duration) {
        if (!element) return;
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.floor(eased * target);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }

        requestAnimationFrame(update);
    }

    function observeStats() {
        const statsRow = document.querySelector('.dash-stats-row');
        if (!statsRow) return;

        const statTargets = {
            'stat-commits': 47,
            'stat-prs': 8,
            'stat-deploys': 3,
            'stat-blockers': 1
        };

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        Object.keys(statTargets).forEach(function (id) {
                            const el = document.getElementById(id);
                            animateCounter(el, statTargets[id], 1200);
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            observer.observe(statsRow);
        }
    }


    /* ───────────────────────────────────
       8. KONAMI CODE EASTER EGG
       ↑↑↓↓←→←→BA triggers confetti
       and logo spin
       ─────────────────────────────────── */
    const konamiSequence = [
        'ArrowUp', 'ArrowUp',
        'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight',
        'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    let konamiIndex = 0;

    document.addEventListener('keydown', function (e) {
        if (e.code === konamiSequence[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiSequence.length) {
                konamiIndex = 0;
                triggerEasterEgg();
            }
        } else {
            konamiIndex = 0;
        }
    });

    function triggerEasterEgg() {
        // Spin the logo
        var logos = document.querySelectorAll('.logo-icon');
        logos.forEach(function (logo) {
            logo.classList.add('spin');
            setTimeout(function () { logo.classList.remove('spin'); }, 1200);
        });

        // Fire confetti
        launchConfetti();
    }

    /* ─── Confetti engine (lightweight, no deps) ─── */
    function launchConfetti() {
        if (!confettiCanvas) return;

        const ctx = confettiCanvas.getContext('2d');
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;

        const particles = [];
        const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];
        const particleCount = 150;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * confettiCanvas.width,
                y: Math.random() * confettiCanvas.height * 0.3 - confettiCanvas.height * 0.1,
                vx: (Math.random() - 0.5) * 8,
                vy: Math.random() * 4 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 6 + 3,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 12,
                opacity: 1
            });
        }

        let frame = 0;
        const maxFrames = 180;

        function animate() {
            if (frame >= maxFrames) {
                ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
                return;
            }

            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

            particles.forEach(function (p) {
                p.x += p.vx;
                p.vy += 0.1; // gravity
                p.y += p.vy;
                p.rotation += p.rotationSpeed;
                p.opacity = Math.max(0, 1 - frame / maxFrames);

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                ctx.restore();
            });

            frame++;
            requestAnimationFrame(animate);
        }

        animate();
    }


    /* ───────────────────────────────────
       INIT
       ─────────────────────────────────── */
    function init() {
        buildPulseChart();
        initScrollReveal();
        observePulseChart();
        observeStats();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

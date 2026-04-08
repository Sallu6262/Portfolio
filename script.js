/* =============================================
   Muhammad Salman Javed — Portfolio
   Interactions & Animations
   ============================================= */

'use strict';

/* ─── Custom Cursor ─── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mx = 0, my = 0;
let fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
});

(function trackFollower() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    follower.style.left = fx + 'px';
    follower.style.top  = fy + 'px';
    requestAnimationFrame(trackFollower);
})();

/* Grow cursor on interactive elements */
document.querySelectorAll('a, button, .project-card, .stat, .skill-item, .project-featured').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('grow');
        follower.classList.add('grow');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('grow');
        follower.classList.remove('grow');
    });
});

/* Hide cursor when mouse leaves window */
document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
});

/* ─── Navigation — Scroll Behaviour ─── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─── Particles Canvas ─── */
(function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let W = canvas.width  = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }, { passive: true });

    const COUNT = 90;
    const ACCENT_RGB = '155, 140, 248';

    class Dot {
        constructor() { this.init(true); }

        init(random) {
            this.x  = random ? Math.random() * W : (Math.random() > 0.5 ? -5 : W + 5);
            this.y  = Math.random() * H;
            this.r  = Math.random() * 1.3 + 0.2;
            this.vx = (Math.random() - 0.5) * 0.25;
            this.vy = (Math.random() - 0.5) * 0.25;
            this.alpha = Math.random() * 0.45 + 0.05;
            this.life  = random ? Math.random() * 300 : 0;
            this.maxLife = Math.random() * 250 + 150;
        }

        step() {
            this.x += this.vx;
            this.y += this.vy;
            this.life++;
            if (this.life > this.maxLife || this.x < -10 || this.x > W + 10 || this.y < -10 || this.y > H + 10) {
                this.init(false);
            }
        }

        draw() {
            const fade = Math.min(this.life / 30, 1) * Math.min((this.maxLife - this.life) / 30, 1);
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${ACCENT_RGB}, ${this.alpha * fade})`;
            ctx.fill();
        }
    }

    const dots = Array.from({ length: COUNT }, () => new Dot());

    (function render() {
        ctx.clearRect(0, 0, W, H);
        dots.forEach(d => { d.step(); d.draw(); });
        requestAnimationFrame(render);
    })();
})();

/* ─── Scroll Reveal — Intersection Observer ─── */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target); /* fire once */
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

reveals.forEach(el => revealObserver.observe(el));

/* ─── Glitch — Infrequent, JS-triggered ─── */
(function glitchLoop() {
    const name = document.getElementById('hero-name');
    if (!name) return;

    function trigger() {
        name.classList.add('glitching');
        setTimeout(() => name.classList.remove('glitching'), 420);

        /* Schedule next glitch — random between 5s and 14s */
        const next = 5000 + Math.random() * 9000;
        setTimeout(trigger, next);
    }

    /* First glitch after 3.5s */
    setTimeout(trigger, 3500);
})();

/* ─── Smooth Anchor Scroll ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

/* ─── Active Nav Link Highlight ─── */
(function activeNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.style.color = link.getAttribute('href') === '#' + entry.target.id
                        ? 'var(--text)'
                        : '';
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
})();

/* ─── Stat Counter Animation ─── */
(function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fade-rise 0.6s var(--ease) forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(s => observer.observe(s));
})();

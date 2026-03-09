/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// --- UTILS ---
const select = (el: string) => document.querySelector(el);
const selectAll = (el: string) => document.querySelectorAll(el);

// --- STICKY HEADER ---
const handleHeader = () => {
    const header = select('#main-header');
    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add('bg-brand-dark/90', 'backdrop-blur-md', 'py-4', 'shadow-xl');
        header.classList.remove('py-6');
    } else {
        header.classList.remove('bg-brand-dark/90', 'backdrop-blur-md', 'py-4', 'shadow-xl');
        header.classList.add('py-6');
    }
};

// --- ANIMATED COUNTERS ---
const animateCounters = () => {
    const counters = selectAll('[data-target]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target as HTMLElement;
                const goal = parseInt(target.getAttribute('data-target') || '0');
                let current = 0;
                const increment = goal / 50; // Adjust for speed

                const updateCounter = () => {
                    if (current < goal) {
                        current += increment;
                        target.innerText = Math.ceil(current).toString();
                        setTimeout(updateCounter, 20);
                    } else {
                        target.innerText = goal.toString();
                    }
                };

                updateCounter();
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
};

// --- SCROLL REVEAL ---
const scrollReveal = () => {
    const reveals = selectAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(reveal => observer.observe(reveal));
};

// --- MOBILE MENU ---
const initMobileMenu = () => {
    const btn = select('#mobile-menu-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
        // Simple alert for now, could be a full overlay
        console.log('Mobile menu clicked');
    });
};

// --- INIT ---
document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('scroll', handleHeader);
    animateCounters();
    scrollReveal();
    initMobileMenu();
});

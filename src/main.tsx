import './index.css';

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
        const nav = select('header nav ul');
        if (!nav) return;

        nav.classList.toggle('hidden');
        nav.classList.toggle('flex');
        nav.classList.toggle('flex-col');
        nav.classList.toggle('absolute');
        nav.classList.toggle('top-20');
        nav.classList.toggle('left-0');
        nav.classList.toggle('w-full');
        nav.classList.toggle('bg-brand-dark');
        nav.classList.toggle('p-8');
        nav.classList.toggle('border-b');
        nav.classList.toggle('border-white/10');
        nav.classList.toggle('z-50');
    });
};

// --- BACK TO TOP ---
const handleBackToTop = () => {
    const btn = select('#back-to-top');
    if (!btn) return;

    if (window.scrollY > 300) {
        btn.classList.add('opacity-100', 'pointer-events-auto');
        btn.classList.remove('opacity-0', 'pointer-events-none');
    } else {
        btn.classList.remove('opacity-100', 'pointer-events-auto');
        btn.classList.add('opacity-0', 'pointer-events-none');
    }
};

const initBackToTop = () => {
    const btn = select('#back-to-top');
    if (!btn) return;
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
};

// --- CONTACT FORM ---
const initContactForm = () => {
    const form = select('#contact-form') as HTMLFormElement;
    const status = select('#form-status') as HTMLElement;
    if (!form || !status) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Simulate API call
        status.innerText = 'Envoi en cours...';
        status.classList.remove('hidden', 'text-green-500', 'text-red-500');
        status.classList.add('text-gray-400');

        setTimeout(() => {
            status.innerText = 'Message envoyé avec succès !';
            status.classList.remove('text-gray-400');
            status.classList.add('text-green-500');
            form.reset();

            setTimeout(() => {
                status.classList.add('hidden');
            }, 5000);
        }, 1500);
    });
};

// --- LOGIN FORM ---
const initLoginForm = () => {
    const form = select('#login-form') as HTMLFormElement;
    const status = select('#login-status') as HTMLElement;
    if (!form || !status) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        status.innerText = 'Connexion...';
        status.classList.remove('hidden', 'text-green-500', 'text-red-500');
        status.classList.add('text-gray-400');

        setTimeout(() => {
            status.innerText = 'Connexion réussie ! Redirection...';
            status.classList.remove('text-gray-400');
            status.classList.add('text-green-500');

            setTimeout(() => {
                window.location.href = '/';
            }, 1000);
        }, 1500);
    });
};

// --- INIT ---
const init = () => {
    window.addEventListener('scroll', () => {
        handleHeader();
        handleBackToTop();
    });
    animateCounters();
    scrollReveal();
    initMobileMenu();
    initBackToTop();
    initContactForm();
    initLoginForm();
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

/**
 * KAROL WIECZORKIEWICZ PORTFOLIO
 * Modern Typographic Design - JavaScript
 */

// Configuration
const CONFIG = {
    password: 'metaleden2026',
    passwordEnabled: true,
    sessionKey: 'portfolio_access_granted',
};

// ===========================================
// PASSWORD PROTECTION
// ===========================================
const PasswordProtection = {
    init() {
        const overlay = document.getElementById('password-overlay');
        const form = document.getElementById('password-form');
        const input = document.getElementById('password-input');
        const error = document.getElementById('password-error');

        if (!overlay || !form) return;

        if (!CONFIG.passwordEnabled || sessionStorage.getItem(CONFIG.sessionKey) === 'true') {
            overlay.style.display = 'none';
            return;
        }

        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        input.focus();

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            if (input.value === CONFIG.password) {
                sessionStorage.setItem(CONFIG.sessionKey, 'true');
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.style.display = 'none';
                    document.body.style.overflow = '';
                }, 300);
            } else {
                error.classList.remove('hidden');
                input.value = '';
                input.focus();
                setTimeout(() => error.classList.add('hidden'), 3000);
            }
        });
    }
};

// ===========================================
// NAVIGATION
// ===========================================
const Navigation = {
    init() {
        const nav = document.getElementById('nav');
        const menuToggle = document.getElementById('menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileLinks = mobileMenu?.querySelectorAll('a');

        // Scroll behavior
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;

            if (currentScroll > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });

        // Mobile menu
        menuToggle?.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('hidden');
            document.body.style.overflow = mobileMenu.classList.contains('hidden') ? '' : 'hidden';
        });

        mobileLinks?.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileMenu.classList.add('hidden');
                document.body.style.overflow = '';
            });
        });

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;

                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
};

// ===========================================
// LIGHTBOX
// ===========================================
const Lightbox = {
    images: [],
    currentIndex: 0,

    init() {
        const lightbox = document.getElementById('lightbox');
        const closeBtn = document.getElementById('lightbox-close');
        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');

        if (!lightbox) return;

        closeBtn?.addEventListener('click', () => this.close());
        prevBtn?.addEventListener('click', () => this.navigate(-1));
        nextBtn?.addEventListener('click', () => this.navigate(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) this.close();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;

            switch (e.key) {
                case 'Escape': this.close(); break;
                case 'ArrowLeft': this.navigate(-1); break;
                case 'ArrowRight': this.navigate(1); break;
            }
        });
    },

    open(element) {
        const lightbox = document.getElementById('lightbox');
        const image = document.getElementById('lightbox-image');
        const counter = document.getElementById('lightbox-counter');

        const grid = element.closest('.media-grid');
        const items = grid?.querySelectorAll('.media-item') || [];

        this.images = Array.from(items).map(item => {
            const img = item.querySelector('img');
            return { src: img?.src, alt: img?.alt };
        });

        this.currentIndex = Array.from(items).indexOf(element.closest('.media-item'));

        this.showImage();
        lightbox.classList.remove('hidden');
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    close() {
        const lightbox = document.getElementById('lightbox');
        lightbox.classList.remove('active');
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    },

    navigate(direction) {
        this.currentIndex += direction;

        if (this.currentIndex < 0) this.currentIndex = this.images.length - 1;
        if (this.currentIndex >= this.images.length) this.currentIndex = 0;

        this.showImage();
    },

    showImage() {
        const image = document.getElementById('lightbox-image');
        const counter = document.getElementById('lightbox-counter');
        const current = this.images[this.currentIndex];

        if (current && image) {
            image.src = current.src;
            image.alt = current.alt;
        }

        if (counter) {
            counter.textContent = `${this.currentIndex + 1} / ${this.images.length}`;
        }
    }
};

// Global function for onclick
function openMedia(element) {
    Lightbox.open(element);
}

// ===========================================
// SCROLL ANIMATIONS
// ===========================================
const ScrollAnimations = {
    init() {
        // Disabled to prevent content hiding issues
        // Elements are visible by default now
    }
};

// ===========================================
// CONTACT FORM
// ===========================================
const ContactForm = {
    init() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            const action = form.getAttribute('action');
            if (action === '#') {
                e.preventDefault();
                alert('Thank you for your message! The form is in demo mode. Configure a service like Formspree to enable sending.');
            }
        });
    }
};

// ===========================================
// INITIALIZATION
// ===========================================
document.addEventListener('DOMContentLoaded', () => {
    PasswordProtection.init();
    Navigation.init();
    Lightbox.init();
    ScrollAnimations.init();
    ContactForm.init();
});

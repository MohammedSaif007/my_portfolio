/* ================================
   Smooth Scrolling
================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
        const href = link.getAttribute('href');
        const target = document.querySelector(href);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ================================
   Theme Toggle (Light / Dark)
================================== */

const root = document.documentElement;
const themeToggleBtn = document.querySelector('[data-theme-toggle]');
const themeIcon = document.querySelector('.theme-icon');

const THEME_KEY = 'ms-portfolio-theme';

function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    if (theme === 'dark') {
        if (themeIcon) themeIcon.textContent = '🌙';
    } else {
        if (themeIcon) themeIcon.textContent = '☀️';
    }
}

// On load – read saved theme
const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === 'dark' || savedTheme === 'light') {
    setTheme(savedTheme);
} else {
    // Default: dark mode
    setTheme('dark');
}

// Toggle on button click
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        setTheme(next);
    });
}

/* ================================
   Mobile Navigation
================================== */

const navToggle = document.querySelector('.nav-toggle');
const body = document.body;

if (navToggle) {
    navToggle.addEventListener('click', () => {
        const isOpen = body.getAttribute('data-nav-open') === 'true';
        body.setAttribute('data-nav-open', String(!isOpen));
    });
}

// Close mobile nav when clicking a nav link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        body.setAttribute('data-nav-open', 'false');
    });
});

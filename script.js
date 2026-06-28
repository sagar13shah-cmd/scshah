// ============================================
// SIDDHARTH C. SHAH - ADVOCATE WEBSITE
// BCI-COMPLIANT JAVASCRIPT
// ============================================

// Disclaimer Overlay Logic
document.addEventListener('DOMContentLoaded', function() {
    const disclaimerOverlay = document.getElementById('disclaimer-overlay');

    // Check if user has already accepted disclaimer
    if (localStorage.getItem('disclaimerAccepted') === 'true') {
        if (disclaimerOverlay) {
            disclaimerOverlay.style.display = 'none';
        }
    }
});

function acceptDisclaimer() {
    localStorage.setItem('disclaimerAccepted', 'true');
    const overlay = document.getElementById('disclaimer-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function declineDisclaimer() {
    window.location.href = 'https://www.google.com';
}

// Mobile Menu Toggle
function toggleMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const nav = document.querySelector('.nav');
    const menuBtn = document.querySelector('.mobile-menu-btn');

    if (nav && menuBtn && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
        nav.classList.remove('active');
    }
});

// Contact Form Handler
function handleSubmit(e) {
    e.preventDefault();

    const form = document.getElementById('contactForm');
    const formData = new FormData(form);

    // Basic validation
    const name = formData.get('name');
    const phone = formData.get('phone');
    const matter = formData.get('matter');
    const disclaimer = formData.get('disclaimer');

    if (!name || !phone || !matter || !disclaimer) {
        alert('Please fill in all required fields and accept the disclaimer.');
        return false;
    }

    // Show confirmation (in production, this would send to a backend)
    alert('Thank you for your inquiry. Please note that this form submission is for appointment scheduling only and does not create a lawyer-client relationship. The office will contact you to confirm your appointment.');

    form.reset();
    return false;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.area-card, .court-item, .step, .doc-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

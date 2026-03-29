// ==========================================
// GSAP Animations
// ==========================================

gsap.registerPlugin(ScrollTrigger);

function initScrollAnimations() {
    // Animate elements on scroll
    gsap.utils.toArray('section').forEach((section, index) => {
        gsap.from(section, {
            opacity: 0,
            y: 100,
            duration: 0.8,
            scrollTrigger: {
                trigger: section,
                start: 'top center',
                end: 'center center',
                scrub: 1,
            }
        });
    });

    // Animate tech items
    gsap.to('.tech-item', {
        duration: 0.5,
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.tech-arsenal',
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
        },
        stagger: 0.1,
    });

    // Project cards animation
    gsap.from('.project-card', {
        duration: 0.8,
        opacity: 0,
        y: 50,
        rotationY: -20,
        scrollTrigger: {
            trigger: '.projects',
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
        },
        stagger: 0.2,
    });

    // Journey items animation
    gsap.from('.journey-item', {
        duration: 0.8,
        opacity: 0,
        x: -100,
        scrollTrigger: {
            trigger: '.journey',
            start: 'top 80%',
            end: 'top -20%',
            scrub: 1,
        },
        stagger: 0.3,
    });

    // Setup items animation
    gsap.from('.setup-item', {
        duration: 0.6,
        opacity: 0,
        scale: 0.8,
        scrollTrigger: {
            trigger: '.setup',
            start: 'top 80%',
        },
        stagger: 0.15,
    });

    // Badge items animation
    gsap.from('.badge-item', {
        duration: 0.6,
        opacity: 0,
        scale: 0.8,
        scrollTrigger: {
            trigger: '.achievements',
            start: 'top 80%',
        },
        stagger: 0.15,
    });
}

// ==========================================
// Interactive Elements
// ==========================================

function initInteractions() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 0.8,
                    scrollTo: { y: target, offsetY: 80 },
                    ease: 'power2.inOut'
                });
            }
        });
    });

    // Hover effects for tech items
    document.querySelectorAll('.tech-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.2,
                scale: 1.05,
                y: -5,
            });
        });

        item.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.2,
                scale: 1,
                y: 0,
            });
        });
    });

    // Section title animation on hover
    document.querySelectorAll('.section-title').forEach(title => {
        title.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                textShadow: '0 0 20px rgba(99, 102, 241, 0.5)',
            });
        });

        title.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                textShadow: '0 0 0px rgba(99, 102, 241, 0)',
            });
        });
    });
}

// ==========================================
// Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP animations
    initScrollAnimations();

    // Initialize interactions
    initInteractions();

    // Add scroll animations to specific elements
    gsap.utils.toArray('[data-animate]').forEach(element => {
        gsap.from(element, {
            duration: 0.8,
            opacity: 0,
            y: 30,
            scrollTrigger: {
                trigger: element,
                start: 'top 85%',
                end: 'top 55%',
                scrub: 1,
            }
        });
    });
});

// Handle visibility change (pause/resume animations)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});

// Scroll-triggered navbar effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
});

// Contact form handling (Formspree)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const status = document.getElementById('formStatus');

        const formData = new FormData(contactForm);
        const endpoint = contactForm.action;

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' },
            });

            if (response.ok) {
                status.textContent = 'Message delivered successfully! I will reply to you shortly.';
                status.style.color = '#34d399';
                contactForm.reset();
            } else {
                const data = await response.json();
                status.textContent = data.error || 'An error occurred while sending your message. Please try again.';
                status.style.color = '#f87171';
            }
        } catch (error) {
            status.textContent = 'Network error. Please check your internet connection and try again.';
            status.style.color = '#f87171';
        }

        setTimeout(() => {
            status.textContent = '';
        }, 7000);
    });
}


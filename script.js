// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements and observe them
document.querySelectorAll('section, .drink-card, .testimonial-card, .story-card, .process-step, .timeline-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Menu category switching
const categoryButtons = document.querySelectorAll('.category-btn');
const menuCategories = document.querySelectorAll('.menu-category');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        const category = button.getAttribute('data-category');
        
        // Remove active class from all buttons and categories
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        menuCategories.forEach(cat => cat.classList.remove('active'));
        
        // Add active class to clicked button and corresponding category
        button.classList.add('active');
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
    });
});

// Process step interaction
const processSteps = document.querySelectorAll('.process-step');

processSteps.forEach(step => {
    step.addEventListener('click', () => {
        processSteps.forEach(s => s.classList.remove('active'));
        step.classList.add('active');
    });
});

// Auto-cycle through process steps
let currentStep = 0;
setInterval(() => {
    processSteps.forEach(s => s.classList.remove('active'));
    processSteps[currentStep].classList.add('active');
    currentStep = (currentStep + 1) % processSteps.length;
}, 4000);

// Form validation and submission
const newsletterForm = document.getElementById('newsletter-form');
const formSuccess = document.getElementById('form-success');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form elements
        const firstName = document.getElementById('firstName');
        const email = document.getElementById('email');
        let isValid = true;
        
        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.textContent = '';
            msg.previousElementSibling.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        });
        
        // Validate first name
        if (!firstName.value.trim()) {
            showError(firstName, 'Please enter your first name');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, 'Please enter your email address');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            const submitButton = newsletterForm.querySelector('.btn-submit');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = 'Joining...';
            submitButton.disabled = true;
            newsletterForm.classList.add('loading');
            
            setTimeout(() => {
                newsletterForm.style.display = 'none';
                formSuccess.classList.add('show');
            }, 2000);
        }
    });
}

function showError(input, message) {
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
        input.style.borderColor = '#FC8181';
    }
}

// Lazy loading for images (simulation)
const imageElements = document.querySelectorAll('.drink-image, .story-card-image, .author-avatar');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            imageObserver.unobserve(entry.target);
        }
    });
}, {
    rootMargin: '50px 0px'
});

imageElements.forEach(img => {
    imageObserver.observe(img);
});

// Drink card interactions
const drinkCards = document.querySelectorAll('.drink-card');

drinkCards.forEach(card => {
    const detailsBtn = card.querySelector('.drink-details-btn');
    
    if (detailsBtn) {
        detailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const drinkName = card.querySelector('h3').textContent;
            
            // Simulate showing drink details
            alert(`More details about ${drinkName} coming soon! Visit us in-store for a full tasting experience.`);
        });
    }
});

// Scroll indicator visibility
const scrollIndicator = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    
    if (scrollPercent > 0.1) {
        scrollIndicator.style.opacity = '0';
    } else {
        scrollIndicator.style.opacity = '1';
    }
});

// Testimonials auto-carousel (optional enhancement)
const testimonialCards = document.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;

// Add hover pause functionality
testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        if (!card.classList.contains('featured')) {
            card.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// Dynamic content loading simulation
function loadDynamicContent() {
    // Simulate loading fresh content (in a real app, this would be an API call)
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '0';
            setTimeout(() => {
                item.style.opacity = '1';
            }, 100);
        }, index * 50);
    });
}

// Load content when menu categories are switched
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        setTimeout(loadDynamicContent, 300);
    });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        if (navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll handlers
const debouncedScrollHandler = debounce(() => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('visible');
            }
        });
    }, 100);
    
    console.log('Artisan Brew Co. website loaded successfully! ☕');
});

// Error handling for failed resources
window.addEventListener('error', (e) => {
    console.warn('Resource failed to load:', e.target.src || e.target.href);
});

// Add touch support for mobile interactions
if ('ontouchstart' in window) {
    document.querySelectorAll('.drink-card, .testimonial-card, .process-step').forEach(el => {
        el.addEventListener('touchstart', () => {
            el.style.transform = 'scale(0.98)';
        });
        
        el.addEventListener('touchend', () => {
            el.style.transform = '';
        });
    });
}
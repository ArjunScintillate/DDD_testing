// JavaScript for Artisan Brew Homepage

class ArtisanBrewApp {
    constructor() {
        this.initializeApp();
    }

    initializeApp() {
        this.setupMobileMenu();
        this.setupScrollEffects();
        this.setupMenuTabs();
        this.setupFormValidation();
        this.setupLazyLoading();
        this.setupAnimations();
        this.setupScrollToTop();
    }

    // Mobile Menu Implementation
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Scroll Effects and Animations
    setupScrollEffects() {
        // Smooth scrolling for navigation links
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Navbar background on scroll
        const navbar = document.querySelector('.navbar');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(245, 230, 211, 0.98)';
                navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            } else {
                navbar.style.background = 'rgba(245, 230, 211, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });

        // Parallax effect for hero section
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            
            if (heroContent) {
                heroContent.style.transform = `translateY(${parallax}px)`;
            }
        });
    }

    // Menu Tabs Functionality
    setupMenuTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.menu-tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;

                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                // Add active class to clicked button and corresponding content
                button.classList.add('active');
                const targetContent = document.querySelector(`[data-content="${targetTab}"]`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }

                // Animate menu items
                this.animateMenuItems(targetContent);
            });
        });
    }

    animateMenuItems(container) {
        if (!container) return;
        
        const menuItems = container.querySelectorAll('.menu-item');
        menuItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.4s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Form Validation and Newsletter Signup
    setupFormValidation() {
        const newsletterForm = document.querySelector('.newsletter-form');
        
        if (!newsletterForm) return;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName');
            const email = document.getElementById('email');
            const interests = document.querySelectorAll('input[name="interests"]:checked');

            // Reset previous error styles
            this.clearFormErrors();

            let isValid = true;

            // Validate first name
            if (!firstName.value.trim()) {
                this.showFieldError(firstName, 'First name is required');
                isValid = false;
            }

            // Validate email
            if (!this.isValidEmail(email.value)) {
                this.showFieldError(email, 'Please enter a valid email address');
                isValid = false;
            }

            // Validate interests
            if (interests.length === 0) {
                this.showFormMessage('Please select at least one interest', 'error');
                isValid = false;
            }

            if (isValid) {
                this.submitNewsletter({
                    firstName: firstName.value,
                    email: email.value,
                    interests: Array.from(interests).map(checkbox => checkbox.value)
                });
            }
        });
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showFieldError(field, message) {
        field.style.borderColor = '#C85A3E';
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Add new error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = '#C85A3E';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.5rem';
        
        field.parentNode.appendChild(errorDiv);
    }

    clearFormErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.remove());

        const inputs = document.querySelectorAll('.form-group input');
        inputs.forEach(input => {
            input.style.borderColor = '#F5E6D3';
        });
    }

    showFormMessage(message, type) {
        const form = document.querySelector('.newsletter-form');
        
        // Remove existing messages
        const existingMessage = form.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'form-message';
        messageDiv.textContent = message;
        messageDiv.style.padding = '1rem';
        messageDiv.style.borderRadius = '8px';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.marginBottom = '1rem';
        
        if (type === 'success') {
            messageDiv.style.background = '#d4edda';
            messageDiv.style.color = '#155724';
            messageDiv.style.border = '1px solid #c3e6cb';
        } else {
            messageDiv.style.background = '#f8d7da';
            messageDiv.style.color = '#721c24';
            messageDiv.style.border = '1px solid #f5c6cb';
        }

        form.insertBefore(messageDiv, form.firstChild);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }

    async submitNewsletter(formData) {
        const submitButton = document.querySelector('.newsletter-form button[type="submit"]');
        const originalText = submitButton.textContent;
        
        // Show loading state
        submitButton.textContent = 'Joining...';
        submitButton.disabled = true;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            this.showFormMessage('Welcome to our coffee community! Check your email for a special discount code.', 'success');
            
            // Reset form
            document.querySelector('.newsletter-form').reset();
            
            // Add celebration animation
            this.celebrateSignup();
            
        } catch (error) {
            this.showFormMessage('Oops! Something went wrong. Please try again.', 'error');
        } finally {
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }
    }

    celebrateSignup() {
        // Create confetti-like effect
        const colors = ['#8B4513', '#C85A3E', '#D4AF37', '#F5E6D3'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    top: 50%;
                    left: 50%;
                    pointer-events: none;
                    z-index: 10000;
                    animation: celebrate 2s ease-out forwards;
                `;
                
                document.body.appendChild(particle);
                
                setTimeout(() => particle.remove(), 2000);
            }, i * 50);
        }

        // Add celebrate animation to CSS
        if (!document.querySelector('#celebrate-style')) {
            const style = document.createElement('style');
            style.id = 'celebrate-style';
            style.textContent = `
                @keyframes celebrate {
                    0% {
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 1;
                    }
                    50% {
                        transform: translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${Math.random() * 600 - 300}px, ${Math.random() * 600 - 300}px) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Lazy Loading Implementation
    setupLazyLoading() {
        const observerOptions = {
            root: null,
            rootMargin: '50px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Add loaded class for animations
                    element.classList.add('loaded');
                    
                    // Stop observing this element
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe elements for lazy loading
        const elementsToObserve = document.querySelectorAll(`
            .section-header,
            .drink-card,
            .step-card,
            .testimonial-card,
            .menu-item,
            .story-card,
            .highlight-card
        `);

        elementsToObserve.forEach(element => {
            observer.observe(element);
        });
    }

    // Enhanced Animations
    setupAnimations() {
        // Intersection Observer for scroll animations
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.2 });

        // Observe animated elements
        const animatedElements = document.querySelectorAll(`
            .hero-badge,
            .hero-title,
            .hero-subtitle,
            .hero-actions,
            .coffee-art
        `);

        animatedElements.forEach(element => {
            animationObserver.observe(element);
        });

        // Add hover effects to interactive elements
        this.setupHoverEffects();
        
        // Setup counter animations
        this.setupCounters();
    }

    setupHoverEffects() {
        // Drink card hover effects
        const drinkCards = document.querySelectorAll('.drink-card');
        drinkCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const visual = card.querySelector('.drink-visual');
                if (visual) {
                    visual.style.transform = 'scale(1.1) rotate(5deg)';
                }
            });

            card.addEventListener('mouseleave', () => {
                const visual = card.querySelector('.drink-visual');
                if (visual) {
                    visual.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });

        // Story card parallax effect
        const storySources = document.querySelectorAll('.story-card');
        storySources.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                card.style.transform = `perspective(1000px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg) translateZ(10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
            });
        });
    }

    setupCounters() {
        // Add some dynamic statistics
        const stats = [
            { element: '.hero-badge', finalValue: '2020', duration: 2000 },
        ];

        stats.forEach(stat => {
            const element = document.querySelector(stat.element);
            if (element && element.textContent.includes('EST.')) {
                // Already has the right content, no need to animate
                return;
            }
        });
    }

    // Scroll to Top Functionality
    setupScrollToTop() {
        // Create scroll to top button
        const scrollBtn = document.createElement('button');
        scrollBtn.innerHTML = '↑';
        scrollBtn.className = 'scroll-to-top';
        scrollBtn.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, var(--accent-color), var(--primary-color));
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        `;

        document.body.appendChild(scrollBtn);

        // Show/hide scroll button
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollBtn.style.opacity = '1';
                scrollBtn.style.visibility = 'visible';
            } else {
                scrollBtn.style.opacity = '0';
                scrollBtn.style.visibility = 'hidden';
            }
        });

        // Scroll to top functionality
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Add hover effect
        scrollBtn.addEventListener('mouseenter', () => {
            scrollBtn.style.transform = 'translateY(-5px) scale(1.1)';
        });

        scrollBtn.addEventListener('mouseleave', () => {
            scrollBtn.style.transform = 'translateY(0) scale(1)';
        });
    }

    // Utility Methods
    debounce(func, wait) {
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

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ArtisanBrewApp();
});

// Additional event listeners for enhanced interactivity
window.addEventListener('load', () => {
    // Add loaded class to body for any additional animations
    document.body.classList.add('loaded');
    
    // Preload images for better performance
    const imageUrls = [
        // Add any image URLs here when implementing real images
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
});

// Handle resize events
window.addEventListener('resize', () => {
    // Recalculate animations or layouts if needed
    const isMobile = window.innerWidth <= 768;
    
    // Adjust animations based on screen size
    if (isMobile) {
        document.body.classList.add('mobile-device');
    } else {
        document.body.classList.remove('mobile-device');
    }
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // In production, you might want to send this to a logging service
});
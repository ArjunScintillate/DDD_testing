// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functionality
    initializeNavigation();
    initializeScrollAnimations();
    initializeMenuModal();
    initializeContactForm();
    initializeLazyLoading();
    initializeScrollToTop();
});

// Mobile Navigation Toggle
function initializeNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');
    const navLinks = document.querySelectorAll('.navbar-links a');

    if (menuToggle && navbarLinks) {
        // Toggle mobile menu
        menuToggle.addEventListener('click', () => {
            navbarLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Animate burger icon
            const bars = menuToggle.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (menuToggle.classList.contains('active')) {
                    if (index === 0) bar.style.transform = 'rotate(45deg) translate(6px, 6px)';
                    if (index === 1) bar.style.opacity = '0';
                    if (index === 2) bar.style.transform = 'rotate(-45deg) translate(6px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });

        // Close menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbarLinks.classList.remove('active');
                menuToggle.classList.remove('active');
                
                // Reset burger icon
                const bars = menuToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navbarLinks.contains(e.target)) {
                navbarLinks.classList.remove('active');
                menuToggle.classList.remove('active');
                
                const bars = menuToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            }
        });
    }

    // Smooth scrolling for navigation links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(44, 24, 16, 0.95)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.background = 'rgba(44, 24, 16, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
        }

        lastScrollY = currentScrollY;
    });
}

// Intersection Observer for Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                
                // Add staggered animation for child elements
                const cards = entry.target.querySelectorAll('.drink-card, .experience-card, .testimonial-card, .menu-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, index * 150);
                });
                
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        observer.observe(element);
        
        // Set initial state for child cards
        const cards = element.querySelectorAll('.drink-card, .experience-card, .testimonial-card, .menu-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease-out';
        });
    });
}

// Menu Modal Functionality
function initializeMenuModal() {
    const menuCards = document.querySelectorAll('.menu-card');
    const modal = document.getElementById('menu-details-modal');
    const closeButton = document.querySelector('.close-button');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');

    if (!modal || !closeButton) return;

    // Menu item data
    const menuData = {
        'espresso': {
            title: 'Premium Espresso',
            description: 'Rich, bold, and perfectly extracted using our signature blend. A concentrated coffee experience that forms the foundation of all our specialty drinks. Notes of dark chocolate and caramel with a smooth, lingering finish.',
            price: '$3.25',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'latte': {
            title: 'Artisan Latte',
            description: 'Perfect harmony of espresso and steamed milk, topped with artistic foam designs. Creamy, smooth, and visually stunning in every cup. Our baristas create unique latte art that makes each cup a masterpiece.',
            price: '$4.50',
            image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'cappuccino': {
            title: 'Classic Cappuccino',
            description: 'The traditional Italian favorite featuring equal parts espresso, steamed milk, and foam. Bold yet balanced, with a rich texture that coffee purists adore. Perfectly crafted using traditional techniques.',
            price: '$4.00',
            image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        },
        'pastries': {
            title: 'Artisan Pastries',
            description: 'Freshly baked croissants, muffins, and seasonal specialties made with premium ingredients. Perfect companions to enhance your coffee experience. All pastries are made fresh daily using locally sourced ingredients.',
            price: '$3.75 - $5.25',
            image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        }
    };

    // Open modal when menu card is clicked
    menuCards.forEach(card => {
        card.addEventListener('click', () => {
            const itemType = card.getAttribute('data-item');
            const itemData = menuData[itemType];
            
            if (itemData) {
                modalImage.src = itemData.image;
                modalImage.alt = itemData.title;
                modalTitle.textContent = itemData.title;
                modalDescription.textContent = itemData.description;
                modalPrice.textContent = itemData.price;
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scrolling
            }
        });
    });

    // Close modal functions
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeButton.addEventListener('click', closeModal);

    // Close modal when clicking outside content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Contact Form Validation and Handling
function initializeContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const subscribeInput = document.getElementById('subscribe');

    // Real-time validation
    const addValidationListeners = (input, validationFn) => {
        input.addEventListener('blur', () => validateField(input, validationFn));
        input.addEventListener('input', () => clearFieldError(input));
    };

    // Validation functions
    const validateName = (value) => {
        const trimmed = value.trim();
        if (trimmed.length < 2) {
            return 'Please enter a valid name (at least 2 characters)';
        }
        if (!/^[a-zA-ZÀ-ÿ\s\-']+$/.test(trimmed)) {
            return 'Name can only contain letters, spaces, hyphens, and apostrophes';
        }
        return null;
    };

    const validateEmail = (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) {
            return 'Email address is required';
        }
        if (!emailRegex.test(value.trim())) {
            return 'Please enter a valid email address';
        }
        return null;
    };

    const validateMessage = (value) => {
        const trimmed = value.trim();
        if (trimmed.length < 10) {
            return 'Please enter a message (at least 10 characters)';
        }
        if (trimmed.length > 1000) {
            return 'Message is too long (maximum 1000 characters)';
        }
        return null;
    };

    // Field validation with visual feedback
    const validateField = (input, validationFn) => {
        const error = validationFn(input.value);
        const fieldGroup = input.closest('.form-group');
        
        clearFieldError(input);
        
        if (error) {
            input.style.borderColor = '#e74c3c';
            input.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.2)';
            
            const errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.textContent = error;
            errorElement.style.color = '#e74c3c';
            errorElement.style.fontSize = '0.9rem';
            errorElement.style.marginTop = '0.5rem';
            errorElement.style.display = 'block';
            
            fieldGroup.appendChild(errorElement);
            return false;
        } else {
            input.style.borderColor = '#27ae60';
            input.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.2)';
            return true;
        }
    };

    const clearFieldError = (input) => {
        const fieldGroup = input.closest('.form-group');
        const existingError = fieldGroup.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        input.style.borderColor = '';
        input.style.boxShadow = '';
    };

    // Add validation listeners
    addValidationListeners(nameInput, validateName);
    addValidationListeners(emailInput, validateEmail);
    addValidationListeners(messageInput, validateMessage);

    // Form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate all fields
        const isNameValid = validateField(nameInput, validateName);
        const isEmailValid = validateField(emailInput, validateEmail);
        const isMessageValid = validateField(messageInput, validateMessage);

        if (!isNameValid || !isEmailValid || !isMessageValid) {
            // Focus on first invalid field
            const firstError = contactForm.querySelector('.field-error');
            if (firstError) {
                const invalidInput = firstError.closest('.form-group').querySelector('input, textarea');
                invalidInput.focus();
            }
            return;
        }

        // Show loading state
        const submitButton = contactForm.querySelector('.btn');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        submitButton.style.opacity = '0.7';

        try {
            // Simulate form submission (replace with actual API call)
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Success message
            showFormMessage('Thank you for your message! We\'ll get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Clear all field styles
            [nameInput, emailInput, messageInput].forEach(clearFieldError);

        } catch (error) {
            showFormMessage('Sorry, there was an error sending your message. Please try again.', 'error');
        } finally {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            submitButton.style.opacity = '1';
        }
    });

    // Show form message
    const showFormMessage = (message, type) => {
        // Remove existing messages
        const existingMessage = contactForm.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        const messageElement = document.createElement('div');
        messageElement.className = 'form-message';
        messageElement.textContent = message;
        messageElement.style.padding = '1rem';
        messageElement.style.borderRadius = '8px';
        messageElement.style.marginBottom = '1.5rem';
        messageElement.style.textAlign = 'center';
        messageElement.style.fontWeight = '500';

        if (type === 'success') {
            messageElement.style.backgroundColor = '#d4edda';
            messageElement.style.color = '#155724';
            messageElement.style.border = '1px solid #c3e6cb';
        } else {
            messageElement.style.backgroundColor = '#f8d7da';
            messageElement.style.color = '#721c24';
            messageElement.style.border = '1px solid #f5c6cb';
        }

        contactForm.insertBefore(messageElement, contactForm.firstChild);

        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    };
}

// Lazy Loading for Images
function initializeLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Add loading animation
                    img.style.opacity = '0';
                    img.style.transition = 'opacity 0.3s ease-in-out';
                    
                    img.onload = () => {
                        img.style.opacity = '1';
                    };
                    
                    // If image is already cached, show it immediately
                    if (img.complete) {
                        img.style.opacity = '1';
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px'
        });

        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Scroll to Top Functionality
function initializeScrollToTop() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '↑';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--brand-secondary), var(--brand-primary));
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease-in-out;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;

    document.body.appendChild(scrollButton);

    // Show/hide scroll button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
        }
    });

    // Scroll to top when clicked
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effects
    scrollButton.addEventListener('mouseenter', () => {
        scrollButton.style.transform = 'scale(1.1)';
        scrollButton.style.boxShadow = '0 6px 16px rgba(0,0,0,0.4)';
    });

    scrollButton.addEventListener('mouseleave', () => {
        scrollButton.style.transform = 'scale(1)';
        scrollButton.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    });
}

// Utility Functions

// Debounce function for performance optimization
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

// Throttle function for scroll events
function throttle(func, limit) {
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

// Enhanced Performance Optimizations
document.addEventListener('DOMContentLoaded', () => {
    // Optimize scroll events with throttling
    const optimizedScrollHandler = throttle(() => {
        // Any scroll-based functionality here
    }, 16); // ~60fps

    window.addEventListener('scroll', optimizedScrollHandler);

    // Preload critical images
    const criticalImages = [
        'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2940&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2940&auto=format&fit=crop'
    ];

    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });

    // Add loading complete class for CSS animations
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// Error Handling and Accessibility Enhancements
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
});

// Keyboard navigation enhancements
document.addEventListener('keydown', (e) => {
    // Allow keyboard navigation for interactive elements
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const style = document.createElement('style');
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid var(--accent-gold) !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(style);
// Netflix Homepage JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initFAQ();
    initEmailForms();
    initLanguageSelector();
    initSmoothScrolling();
    initHeaderScroll();
    initSignInButton();
});

// FAQ Accordion Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            question.addEventListener('click', function(e) {
                e.preventDefault();
                const isActive = item.classList.contains('active');
                
                // Close all FAQ items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = '0';
                    }
                });
                
                // Open clicked item if it wasn't already active
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });
        }
    });
}

// Email Form Validation and Handling
function initEmailForms() {
    const emailForms = document.querySelectorAll('#emailSignupForm, #faqEmailForm');
    
    emailForms.forEach(form => {
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('.email-input');
            if (!emailInput) return;
            
            const email = emailInput.value.trim();
            let errorElement = form.querySelector('.error-message');
            
            // Create error element if it doesn't exist
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                form.appendChild(errorElement);
            }
            
            // Clear previous error
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            
            // Validate email
            if (!email) {
                showError(errorElement, 'Email is required.');
                emailInput.focus();
                return;
            }
            
            if (!isValidEmail(email)) {
                showError(errorElement, 'Please enter a valid email address.');
                emailInput.focus();
                return;
            }
            
            // Simulate form submission
            handleEmailSubmission(email, form);
        });
        
        // Real-time validation
        const emailInput = form.querySelector('.email-input');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const email = this.value.trim();
                let errorElement = form.querySelector('.error-message');
                
                if (!errorElement) {
                    errorElement = document.createElement('div');
                    errorElement.className = 'error-message';
                    form.appendChild(errorElement);
                }
                
                if (email && !isValidEmail(email)) {
                    showError(errorElement, 'Please enter a valid email address.');
                } else {
                    errorElement.textContent = '';
                    errorElement.style.display = 'none';
                }
            });
            
            // Clear error on input
            emailInput.addEventListener('input', function() {
                const errorElement = form.querySelector('.error-message');
                if (errorElement) {
                    errorElement.textContent = '';
                    errorElement.style.display = 'none';
                }
            });
        }
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(errorElement, message) {
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Handle email submission
function handleEmailSubmission(email, form) {
    const submitButton = form.querySelector('.get-started-btn');
    if (!submitButton) return;
    
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = 'Processing...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Show success message (in a real app, you'd redirect to signup page)
        alert(`Thank you! We'll use ${email} to set up your Netflix account.`);
        
        // Clear form
        form.reset();
    }, 1500);
}

// Language Selector Functionality
function initLanguageSelector() {
    const languageSelectors = document.querySelectorAll('.language-dropdown');
    
    languageSelectors.forEach(selector => {
        if (selector) {
            selector.addEventListener('change', function(e) {
                e.preventDefault();
                const selectedLanguage = this.value;
                handleLanguageChange(selectedLanguage);
            });
        }
    });
}

// Handle language change
function handleLanguageChange(language) {
    // In a real application, this would change the page content
    // For demo purposes, we'll just show an alert
    const languageNames = {
        'en': 'English',
        'hi': 'हिन्दी'
    };
    
    alert(`Language changed to: ${languageNames[language] || language}`);
    
    // Update all language selectors to match
    const languageSelectors = document.querySelectorAll('.language-dropdown');
    languageSelectors.forEach(selector => {
        if (selector) {
            selector.value = language;
        }
    });
}

// Sign In Button Functionality
function initSignInButton() {
    const signInButton = document.querySelector('.sign-in-btn');
    
    if (signInButton) {
        signInButton.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real app, this would redirect to sign-in page
            alert('Redirecting to Netflix sign-in page...');
        });
    }
}

// Smooth Scrolling for Internal Links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle internal links
            if (href === '#' || href.length === 1) {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (!header) return;
    
    let lastScrollY = window.scrollY;
    
    function updateHeader() {
        const currentScrollY = window.scrollY;
        const scrolledPastHero = currentScrollY > window.innerHeight * 0.1;
        
        if (scrolledPastHero) {
            header.style.background = 'rgba(0, 0, 0, 0.9)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.transition = 'background 0.3s ease';
        } else {
            header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.7) 10%, transparent)';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollY = currentScrollY;
    }
    
    // Throttle scroll events for performance
    let ticking = false;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(function() {
                updateHeader();
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Keyboard Navigation for FAQ
document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('faq-question')) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.target.click();
        }
    }
});

// Add loading animation for images (if any were to be added later)
function addImageLoadingEffects() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.display = 'none';
        });
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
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
    
    // Observe feature sections
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize scroll animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Small delay to ensure all elements are rendered
    setTimeout(initScrollAnimations, 100);
});

// Handle form input focus effects
function initInputEffects() {
    const inputs = document.querySelectorAll('.email-input');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (this.parentElement) {
                this.parentElement.classList.add('focused');
            }
        });
        
        input.addEventListener('blur', function() {
            if (this.parentElement) {
                this.parentElement.classList.remove('focused');
                if (this.value.trim() !== '') {
                    this.parentElement.classList.add('filled');
                } else {
                    this.parentElement.classList.remove('filled');
                }
            }
        });
    });
}

// Initialize input effects
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(initInputEffects, 100);
});

// Handle resize events for responsive behavior
window.addEventListener('resize', function() {
    // Close all open FAQ items on mobile resize to prevent layout issues
    if (window.innerWidth <= 768) {
        const activeFaqItems = document.querySelectorAll('.faq-item.active');
        activeFaqItems.forEach(item => {
            item.classList.remove('active');
            const answer = item.querySelector('.faq-answer');
            if (answer) {
                answer.style.maxHeight = '0';
            }
        });
    }
});

// Utility function to debounce events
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

// Export functions for potential external use
window.NetflixApp = {
    initFAQ,
    initEmailForms,
    initLanguageSelector,
    initSmoothScrolling,
    isValidEmail
};
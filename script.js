// ===========================
// Mobile Navigation
// ===========================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// Navbar Scroll Effect
// ===========================
const navbar = document.querySelector('.navbar');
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

// ===========================
// Particle Effect for Hero Section
// ===========================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on page load
window.addEventListener('DOMContentLoaded', createParticles);

// ===========================
// Scroll Animation Observer
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
});

// ===========================
// Testimonial Slider
// ===========================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

let currentTestimonial = 0;

function showTestimonial(index) {
    // Hide all testimonials
    testimonialCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show current testimonial
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
    }
    
    // Activate current dot
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

// Event listeners for slider buttons
if (nextBtn) {
    nextBtn.addEventListener('click', nextTestimonial);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
}

// Event listeners for dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Auto-advance testimonials every 5 seconds
setInterval(nextTestimonial, 5000);

// ===========================
// Counter Animation for Hero Stats
// ===========================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Animate counters when hero section is visible
const heroStatsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const hasPlus = text.includes('+');
                const hasPercent = text.includes('%');
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                
                animateCounter(stat, number);
                
                // Add suffix after animation
                setTimeout(() => {
                    let suffix = '';
                    if (hasPlus) suffix = '+';
                    if (hasPercent) suffix = '%';
                    stat.textContent = number + suffix;
                }, 2100);
            });
            heroStatsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    heroStatsObserver.observe(heroStats);
}

// ===========================
// Service Cards Hover Effect (Original)
// ===========================
const originalServiceCards = document.querySelectorAll('.service-card');

originalServiceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===========================
// Portfolio Filter (Optional Enhancement)
// ===========================
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
    item.addEventListener('click', function() {
        // Add click animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// ===========================
// Contact Form Handling
// ===========================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        
        // Show loading state
        const submitBtn = this.querySelector('.btn-primary');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            // Show success message
            submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
            submitBtn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
            
            // Reset form
            this.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 3000);
        }, 1500);
    });
}

// ===========================
// Newsletter Form Handling
// ===========================
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const input = this.querySelector('input[type="email"]');
        const button = this.querySelector('button');
        const originalContent = button.innerHTML;
        
        // Show loading state
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        // Simulate subscription (replace with actual API call)
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i>';
            input.value = '';
            
            // Reset after 2 seconds
            setTimeout(() => {
                button.innerHTML = originalContent;
            }, 2000);
        }, 1000);
    });
}

// ===========================
// Parallax Effect for Hero
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled * 0.002);
    }
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ===========================
// Active Navigation Link Highlighting
// ===========================
const sections = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===========================
// Button Click Ripple Effect
// ===========================
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple effect to all buttons
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta');
buttons.forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add ripple styles dynamically
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Cursor Trail Effect (Optional)
// ===========================
let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    cursorTrail.push({ x: e.clientX, y: e.clientY });
    if (cursorTrail.length > trailLength) {
        cursorTrail.shift();
    }
});

// ===========================
// Lazy Loading Images (if any are added)
// ===========================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// ===========================
// Scroll to Top Button (Optional Enhancement)
// ===========================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
    z-index: 999;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) translateY(-5px)';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) translateY(0)';
});

// ===========================
// FAQ Functionality
// ===========================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
        // Close all other FAQ items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current FAQ item
        item.classList.toggle('active');
    });
});

// ===========================
// Pricing Card Interactions
// ===========================
const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        }
    });

    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(0) scale(1)';
        }
    });
});

// ===========================
// Animate Elements on Scroll for All Pages
// ===========================
function animateOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    const windowHeight = window.innerHeight;

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add('aos-animate');
        }
    });
}

// Initialize scroll animations for all pages
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ===========================
// Story Section Counter Animation (About Page)
// ===========================
function animateStoryCounters() {
    const storyStats = document.querySelectorAll('.story-stat .stat-number');

    storyStats.forEach(stat => {
        const target = parseInt(stat.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };

        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(stat);
    });
}

// Initialize story counters if on about page
if (document.querySelector('.story-stats')) {
    window.addEventListener('load', animateStoryCounters);
}

// ===========================
// Process Timeline Animation
// ===========================
function animateProcessTimeline() {
    const steps = document.querySelectorAll('.process-step');

    steps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(50px)';

        setTimeout(() => {
            step.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            step.style.opacity = '1';
            step.style.transform = 'translateY(0)';
        }, index * 300);
    });
}

// Initialize process animation if on services page
if (document.querySelector('.process-timeline')) {
    window.addEventListener('load', animateProcessTimeline);
}

// ===========================
// Achievement Items Animation
// ===========================
function animateAchievements() {
    const achievements = document.querySelectorAll('.achievement-item');

    achievements.forEach((achievement, index) => {
        achievement.style.opacity = '0';
        achievement.style.transform = 'translateX(-50px)';

        setTimeout(() => {
            achievement.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            achievement.style.opacity = '1';
            achievement.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Initialize achievements animation if on about page
if (document.querySelector('.achievements-grid')) {
    window.addEventListener('load', animateAchievements);
}

// ===========================
// Mission Cards Hover Effect
// ===========================
const missionCards = document.querySelectorAll('.mission-card, .value-item');

missionCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===========================
// Service Cards Enhanced Interaction
// ===========================
const enhancedServiceCards = document.querySelectorAll('.service-card');

enhancedServiceCards.forEach(card => {
    const icon = card.querySelector('.service-icon');

    card.addEventListener('mouseenter', function() {
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });

    card.addEventListener('mouseleave', function() {
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    });
});

// ===========================
// Platform Tags Animation
// ===========================
function animatePlatformTags() {
    const platforms = document.querySelectorAll('.platform, .content-type, .ppc-platform');

    platforms.forEach((platform, index) => {
        platform.style.opacity = '0';
        platform.style.transform = 'scale(0.8)';

        setTimeout(() => {
            platform.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            platform.style.opacity = '1';
            platform.style.transform = 'scale(1)';
        }, index * 100);
    });
}

// Initialize platform animations if elements exist
if (document.querySelector('.platforms, .content-types, .ppc-platforms')) {
    window.addEventListener('load', animatePlatformTags);
}

// ===========================
// Enhanced Button Interactions
// ===========================
const enhancedButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .pricing-btn, .service-link');

enhancedButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ===========================
// Contact Form Enhancement
// ===========================
const enhancedContactForm = document.getElementById('contactForm');

if (enhancedContactForm) {
    const inputs = enhancedContactForm.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });

        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
}

// ===========================
// Newsletter Form Enhancement
// ===========================
const newsletterForms = document.querySelectorAll('.newsletter-form');

newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const input = this.querySelector('input[type="email"]');
        const button = this.querySelector('button');
        const originalText = button.innerHTML;

        // Show loading state
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

        // Simulate submission
        setTimeout(() => {
            button.innerHTML = '<i class="fas fa-check"></i>';
            input.value = '';
            input.placeholder = 'Thank you for subscribing!';

            // Reset after 3 seconds
            setTimeout(() => {
                button.innerHTML = originalText;
                input.placeholder = 'Your email';
            }, 3000);
        }, 1000);
    });
});

// ===========================
// Smooth Page Transitions
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ===========================
// Loading Animation for All Pages
// ===========================
window.addEventListener('load', function() {
    // Hide loading spinner if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 300);
    }

    // Animate page elements
    const animatedElements = document.querySelectorAll('.service-card, .team-member, .portfolio-item');

    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ===========================
// Enhanced Mobile Menu
// ===========================
function enhanceMobileMenu() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu
            const hamburger = document.querySelector('.hamburger');
            const navMenu = document.querySelector('.nav-menu');

            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
}

// Initialize mobile menu enhancements
document.addEventListener('DOMContentLoaded', enhanceMobileMenu);

// ===========================
// Console Welcome Message
// ===========================
console.log('%c Welcome to Nexus Digital! ',
    'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px;');
console.log('%c Built with ❤️ by Nexus Digital Team',
    'color: #667eea; font-size: 12px;');

// ===========================
// Portfolio Filter Functionality
// ===========================
function initializePortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (!filterButtons.length || !portfolioItems.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const categories = item.getAttribute('data-category');

                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Initialize portfolio filter if on portfolio page
if (document.querySelector('.portfolio-filter')) {
    document.addEventListener('DOMContentLoaded', initializePortfolioFilter);
}

// ===========================
// Portfolio Items Enhanced Animation
// ===========================
function animatePortfolioItems() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.9)';

        setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
        }, index * 150);
    });
}

// Initialize portfolio animations if on portfolio page
if (document.querySelector('.portfolio-showcase')) {
    window.addEventListener('load', animatePortfolioItems);
}

// ===========================
// Case Study Animation
// ===========================
function animateCaseStudies() {
    const caseStudies = document.querySelectorAll('.case-study');

    caseStudies.forEach((study, index) => {
        study.style.opacity = '0';
        study.style.transform = 'translateX(-50px)';

        setTimeout(() => {
            study.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            study.style.opacity = '1';
            study.style.transform = 'translateX(0)';
        }, index * 300);
    });
}

// Initialize case study animations if on portfolio page
if (document.querySelector('.detailed-cases')) {
    window.addEventListener('load', animateCaseStudies);
}

// ===========================
// Industry Cards Animation
// ===========================
function animateIndustryCards() {
    const industryCards = document.querySelectorAll('.industry-card');

    industryCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Initialize industry animations if on portfolio page
if (document.querySelector('.industries-grid')) {
    window.addEventListener('load', animateIndustryCards);
}

// ===========================
// Counter Animation for Portfolio Stats
// ===========================
function animatePortfolioCounters() {
    const resultNumbers = document.querySelectorAll('.result-number');

    resultNumbers.forEach(number => {
        const target = parseInt(number.textContent.replace(/[^0-9]/g, ''));
        const suffix = number.textContent.replace(/[0-9]/g, '');
        const duration = 1500;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                number.textContent = Math.ceil(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                number.textContent = target + suffix;
            }
        };

        // Start animation when element is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(number);
    });
}

// Initialize portfolio counters if elements exist
if (document.querySelector('.result-number')) {
    window.addEventListener('load', animatePortfolioCounters);
}

// ===========================
// Contact Methods Animation
// ===========================
function animateContactMethods() {
    const contactMethods = document.querySelectorAll('.contact-method');

    contactMethods.forEach((method, index) => {
        method.style.opacity = '0';
        method.style.transform = 'translateY(30px)';

        setTimeout(() => {
            method.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            method.style.opacity = '1';
            method.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Initialize contact methods animation if on contact page
if (document.querySelector('.contact-methods')) {
    window.addEventListener('load', animateContactMethods);
}

// ===========================
// Enhanced Contact Form Functionality
// ===========================
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    // Form validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        if (validateForm(this)) {
            submitContactForm(this);
        }
    });
}

// Field validation
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getFieldLabel(field)} is required`;
    }

    // Email validation
    if (field.type === 'email' && value && !isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
    }

    // Phone validation
    if (field.type === 'tel' && value && !isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
    }

    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }

    return isValid;
}

// Form validation
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input, select, textarea');

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}

// Submit contact form
function submitContactForm(form) {
    const submitBtn = form.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;

    // Show loading state
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    // Collect form data
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }

    // Simulate API call
    setTimeout(() => {
        // Show success state
        submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
        submitBtn.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';

        // Reset form
        form.reset();

        // Reset button after 4 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 4000);

        // Show success message
        showNotification('Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.', 'success');
    }, 2000);
}

// Show field error
function showFieldError(field, message) {
    clearFieldError(field);

    field.style.borderColor = '#ff4757';

    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ff4757;
        font-size: 0.85rem;
        margin-top: 0.3rem;
        animation: slideIn 0.3s ease;
    `;

    field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(field) {
    field.style.borderColor = '';
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Get field label
function getFieldLabel(field) {
    const label = field.parentNode.querySelector('label');
    return label ? label.textContent.replace('*', '').trim() : field.name;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'times' : 'info'}-circle"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4ecdc4' : type === 'error' ? '#ff4757' : '#667eea'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);

    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        font-size: 1rem;
        transition: opacity 0.3s ease;
    }

    .notification-close:hover {
        opacity: 0.7;
    }
`;
document.head.appendChild(notificationStyle);

// Initialize contact form if on contact page
if (document.getElementById('contactForm')) {
    document.addEventListener('DOMContentLoaded', initializeContactForm);
}

// ===========================
// Map Section Enhancement
// ===========================
function initializeMapSection() {
    const directionsBtn = document.querySelector('.directions-btn');

    if (directionsBtn) {
        directionsBtn.addEventListener('click', function() {
            const address = '123 Digital Avenue, Tech City, TC 12345';
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
            window.open(googleMapsUrl, '_blank');
        });
    }
}

// Initialize map section if on contact page
if (document.querySelector('.map-section')) {
    document.addEventListener('DOMContentLoaded', initializeMapSection);
}

// ===========================
// Contact Methods Click Handlers
// ===========================
function initializeContactMethods() {
    const phoneMethod = document.querySelector('.contact-method:nth-child(1)');
    const emailMethod = document.querySelector('.contact-method:nth-child(2)');
    const addressMethod = document.querySelector('.contact-method:nth-child(3)');
    const scheduleMethod = document.querySelector('.contact-method:nth-child(4)');

    if (phoneMethod) {
        phoneMethod.addEventListener('click', () => {
            window.location.href = 'tel:+15551234567';
        });
    }

    if (emailMethod) {
        emailMethod.addEventListener('click', () => {
            window.location.href = 'mailto:hello@nexusdigital.com';
        });
    }

    if (addressMethod) {
        addressMethod.addEventListener('click', () => {
            const address = '123 Digital Avenue, Tech City, TC 12345';
            const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
            window.open(googleMapsUrl, '_blank');
        });
    }

    if (scheduleMethod) {
        const scheduleBtn = scheduleMethod.querySelector('.schedule-btn');
        if (scheduleBtn) {
            scheduleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showNotification('Schedule booking feature coming soon!', 'info');
            });
        }
    }
}

// Initialize contact methods if on contact page
if (document.querySelector('.contact-methods')) {
    document.addEventListener('DOMContentLoaded', initializeContactMethods);
}

// ===========================
// Blog Search and Filter Functionality
// ===========================
function initializeBlogFeatures() {
    const searchInput = document.querySelector('.search-box input');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');
    const loadMoreBtn = document.querySelector('.load-more-btn');

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();

            blogCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const content = card.querySelector('p').textContent.toLowerCase();
                const category = card.querySelector('.post-category').textContent.toLowerCase();

                if (title.includes(searchTerm) || content.includes(searchTerm) || category.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-category');

            blogCards.forEach(card => {
                const categories = card.getAttribute('data-category');

                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Load more functionality
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more articles
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;

            setTimeout(() => {
                this.innerHTML = 'Load More Articles';
                this.disabled = false;
                showNotification('More articles loaded successfully!', 'success');
            }, 1500);
        });
    }
}

// Initialize blog features if on blog page
if (document.querySelector('.blog-grid')) {
    document.addEventListener('DOMContentLoaded', initializeBlogFeatures);
}

// ===========================
// Blog Newsletter Form
// ===========================
function initializeBlogNewsletter() {
    const blogNewsletterForm = document.querySelector('.blog-newsletter-form');

    if (blogNewsletterForm) {
        blogNewsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const inputs = this.querySelectorAll('input');
            let isValid = true;

            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4757';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (isValid) {
                const button = this.querySelector('button');
                const originalText = button.innerHTML;

                button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

                setTimeout(() => {
                    button.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
                    this.reset();

                    setTimeout(() => {
                        button.innerHTML = originalText;
                    }, 3000);

                    showNotification('Successfully subscribed to our newsletter!', 'success');
                }, 1000);
            } else {
                showNotification('Please fill in all required fields', 'error');
            }
        });
    }
}

// Initialize blog newsletter if on blog page
if (document.querySelector('.blog-newsletter-form')) {
    document.addEventListener('DOMContentLoaded', initializeBlogNewsletter);
}

// ===========================
// Featured Post Animation
// ===========================
function animateFeaturedPost() {
    const featuredContent = document.querySelector('.featured-content');

    if (featuredContent) {
        const featuredImage = featuredContent.querySelector('.featured-image');
        const featuredText = featuredContent.querySelector('.featured-text');

        featuredImage.style.opacity = '0';
        featuredImage.style.transform = 'translateX(-50px)';
        featuredText.style.opacity = '0';
        featuredText.style.transform = 'translateX(50px)';

        setTimeout(() => {
            featuredImage.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            featuredImage.style.opacity = '1';
            featuredImage.style.transform = 'translateX(0)';

            setTimeout(() => {
                featuredText.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                featuredText.style.opacity = '1';
                featuredText.style.transform = 'translateX(0)';
            }, 300);
        }, 500);
    }
}

// Initialize featured post animation if on blog page
if (document.querySelector('.featured-post')) {
    window.addEventListener('load', animateFeaturedPost);
}

// ===========================
// Category Cards Animation
// ===========================
function animateCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');

    categoryCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Initialize category cards animation if on blog page
if (document.querySelector('.categories-grid')) {
    window.addEventListener('load', animateCategoryCards);
}

// ===========================
// Blog Cards Enhanced Interaction
// ===========================
function initializeBlogCards() {
    const blogCards = document.querySelectorAll('.blog-card');

    blogCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add subtle click animation
            this.style.transform = 'scale(0.98) translateY(-4px)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px)';
            }, 150);
        });

        // Mouse leave to reset
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-8px)';
        });
    });
}

// Initialize blog cards if on blog page
if (document.querySelector('.articles-grid')) {
    document.addEventListener('DOMContentLoaded', initializeBlogCards);
}

// ===========================
// Performance Monitoring
// ===========================
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd -
                    window.performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
});

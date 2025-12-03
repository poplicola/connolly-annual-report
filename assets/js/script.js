/*
 * W&L Entrepreneurship Annual Report 2024-2025
 * Interactive JavaScript Features
 */

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScrolling();
    initScrollProgress();
    initIntersectionObserver();
    initCounterAnimations();
    initNavHighlighting();
});

/**
 * Smooth Scrolling for Navigation Links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.nav-sticky').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Progress Indicator
 */
function initScrollProgress() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 70px;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #1e3a8a, #3b82f6);
        z-index: 101;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.scrollY / scrollHeight) * 100;
        progressBar.style.width = `${Math.min(scrollProgress, 100)}%`;
    });
}

/**
 * Intersection Observer for Animations
 */
function initIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animations for metric cards
                if (entry.target.classList.contains('metric-card')) {
                    animateMetricCard(entry.target);
                }
                
                // Trigger stagger animations for grids
                if (entry.target.classList.contains('spotlight-grid') || 
                    entry.target.classList.contains('engagement-grid')) {
                    animateGridItems(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(`
        .metric-card,
        .spotlight-card,
        .engagement-card,
        .priority-card,
        .discovery-block,
        .hero-stats,
        .spotlight-grid,
        .engagement-grid
    `);
    
    animatedElements.forEach(el => observer.observe(el));
    
    // Add CSS for animations
    addAnimationStyles();
}

/**
 * Add CSS Animation Styles
 */
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .metric-card,
        .spotlight-card,
        .engagement-card,
        .priority-card,
        .discovery-block,
        .hero-stats {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .stagger-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.4s ease, transform 0.4s ease;
        }
        
        .stagger-animate {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        @media (prefers-reduced-motion: reduce) {
            .metric-card,
            .spotlight-card,
            .engagement-card,
            .priority-card,
            .discovery-block,
            .hero-stats,
            .stagger-item {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Animate Counter Numbers
 */
function initCounterAnimations() {
    // This will be triggered by intersection observer
    window.animateCounters = function(container) {
        const counters = container.querySelectorAll('.stat-number, .metric-year .number, .metric-showcase .number, .eir-stat .number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
            if (isNaN(target) || target === 0) return;
            
            const duration = 1500;
            const start = performance.now();
            const originalText = counter.textContent;
            const prefix = originalText.match(/^[^0-9]*/)?.[0] || '';
            const suffix = originalText.match(/[^0-9]*$/)?.[0] || '';
            
            function animate(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out animation
                const easeOutProgress = 1 - Math.pow(1 - progress, 3);
                const currentValue = Math.floor(target * easeOutProgress);
                
                counter.textContent = prefix + currentValue + suffix;
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    counter.textContent = originalText;
                }
            }
            
            requestAnimationFrame(animate);
        });
    };
}

/**
 * Animate Metric Card
 */
function animateMetricCard(card) {
    // Animate counters
    setTimeout(() => {
        window.animateCounters(card);
    }, 200);
    
    // Add visual feedback for changes
    const changeElements = card.querySelectorAll('.metric-change.positive');
    changeElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.transform = 'scale(1.1)';
            el.style.transition = 'transform 0.3s ease';
            setTimeout(() => {
                el.style.transform = 'scale(1)';
            }, 300);
        }, 800 + (index * 100));
    });
}

/**
 * Animate Grid Items with Stagger
 */
function animateGridItems(grid) {
    const items = grid.children;
    
    Array.from(items).forEach((item, index) => {
        item.classList.add('stagger-item');
        setTimeout(() => {
            item.classList.add('stagger-animate');
        }, index * 100);
    });
}

/**
 * Navigation Highlighting
 */
function initNavHighlighting() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollY = window.scrollY;
        const navHeight = document.querySelector('.nav-sticky').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 50;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Add active nav styles
    const navStyle = document.createElement('style');
    navStyle.textContent = `
        .nav-link.active {
            color: #1e3a8a !important;
            background-color: #f1f5f9 !important;
            font-weight: 600;
        }
    `;
    document.head.appendChild(navStyle);
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
}

/**
 * Print Functionality with Image Optimization
 */
const originalImageSources = new Map();

window.addEventListener('beforeprint', function() {
    // Add any pre-print adjustments here
    document.body.classList.add('printing');
    
    // Swap images to compressed versions for smaller PDF
    const imagesToCompress = [
        'Entrepreneurship_Summit_4-11-25__146.jpg',
        'img_5899.jpg',
        'IMG_4911.jpeg',
        'IMG_6037.jpeg',
        'Entrepreneurship_Summit_4-11-25__219.jpg',
        'IMG_6352.jpeg',
        'IMG_8308.jpeg',
        'Entrepreneurship_Summit_4-12-25__299.jpg',
        'IMG_6825.jpeg'
    ];
    
    imagesToCompress.forEach(imageName => {
        const images = document.querySelectorAll(`img[src*="${imageName}"]`);
        images.forEach(img => {
            // Store original source
            originalImageSources.set(img, img.src);
            // Replace with compressed version
            img.src = img.src.replace('/images/', '/images/print/');
        });
    });
});

window.addEventListener('afterprint', function() {
    // Clean up after printing
    document.body.classList.remove('printing');
    
    // Restore original high-res images
    originalImageSources.forEach((originalSrc, img) => {
        img.src = originalSrc;
    });
    originalImageSources.clear();
});

/**
 * Accessibility Enhancements
 */
document.addEventListener('keydown', function(e) {
    // Skip to main content with Tab + Enter
    if (e.key === 'Enter' && e.target.classList.contains('skip-to-main')) {
        e.preventDefault();
        document.querySelector('main, #overview')?.focus();
    }
});

/**
 * Performance Optimization - Debounce Scroll Events
 */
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

// Apply debouncing to scroll-heavy functions
const debouncedScrollHandler = debounce(() => {
    // Any heavy scroll operations can go here
}, 16); // ~60fps

window.addEventListener('scroll', debouncedScrollHandler);

/**
 * Error Handling
 */
window.addEventListener('error', function(e) {
    console.error('Report JavaScript Error:', e.error);
    // Could send to analytics service in production
});

// Console welcome message
console.log(`
    🎓 W&L Entrepreneurship Annual Report 2024-2025
    Built with modern web technologies for optimal performance and accessibility.
    
    Features:
    • Smooth scrolling navigation
    • Animated metrics and counters  
    • Print-optimized layout
    • Responsive design
    • Accessibility enhancements
`);
// ============================================
// NAVIGATION
// ============================================

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('mobile');
        hamburger.textContent = navLinks.classList.contains('mobile') ? '✕' : '☰';
    });
}

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('mobile');
        hamburger.textContent = '☰';
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('.section, #hero');
const navLinksAll = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinksAll.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    // Navbar background on scroll
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// ============================================
// TYPEWRITER EFFECT
// ============================================

const typewriterText = document.getElementById('typewriter-text');

if (typewriterText) {
    const text = `"I started coding at 9 because I wanted to build my own games. Now at 12, I've built 50+ projects and helped 10+ businesses grow their online presence."`;
    let index = 0;
    let isDeleting = false;

    function typeWriter() {
        if (!isDeleting) {
            typewriterText.textContent = text.substring(0, index + 1);
            index++;
            
            if (index === text.length) {
                // Pause at the end, then delete
                setTimeout(() => {
                    isDeleting = true;
                    setTimeout(typeWriter, 500);
                }, 3000);
                return;
            }
            
            // Random speed for realistic typing
            const speed = Math.random() * 60 + 40;
            setTimeout(typeWriter, speed);
        } else {
            typewriterText.textContent = text.substring(0, index - 1);
            index--;
            
            if (index === 0) {
                isDeleting = false;
                setTimeout(typeWriter, 1000);
                return;
            }
            
            const speed = Math.random() * 30 + 20;
            setTimeout(typeWriter, speed);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 1000);
}

// ============================================
// STAT COUNTERS
// ============================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number, .stat-card-number');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isFloat = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = easeOutQuart * target;
            
            if (isFloat) {
                counter.textContent = current.toFixed(1);
            } else {
                counter.textContent = Math.floor(current);
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                if (isFloat) {
                    counter.textContent = target.toFixed(1);
                } else {
                    counter.textContent = target;
                }
            }
        }
        
        requestAnimationFrame(updateCounter);
    });
}

// ============================================
// SKILL BARS
// ============================================

function animateSkillBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    
    bars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        // Small delay for each bar for staggered effect
        const delay = Array.from(bars).indexOf(bar) * 200;
        
        setTimeout(() => {
            bar.style.width = width + '%';
        }, delay + 500);
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================

function revealOnScroll() {
    const elements = document.querySelectorAll('.skill-category, .project-card, .stat-card, .badge-item, .top-skill-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add stagger
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// PROJECT FILTERS
// ============================================

function setupProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// TIMELINE INTERACTIONS
// ============================================

function setupTimeline() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            const year = item.getAttribute('data-year');
            // You can add more interaction here
            console.log(`Timeline clicked: ${year}`);
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================

function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('.btn-submit');
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoader = submitBtn.querySelector('.btn-loader');
            
            // Show loading
            btnText.style.display = 'none';
            btnLoader.style.display = 'inline';
            
            // Simulate sending
            setTimeout(() => {
                btnLoader.style.display = 'none';
                btnText.textContent = '✅ Message Sent!';
                btnText.style.display = 'inline';
                
                // Reset form
                form.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    btnText.textContent = 'Send Message 🚀';
                }, 3000);
            }, 2000);
        });
        
        // Input focus effects
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.querySelector('label').style.color = '#FF6B00';
            });
            input.addEventListener('blur', function() {
                this.parentElement.querySelector('label').style.color = '';
            });
        });
    }
}

// ============================================
// TOP SKILL CARDS 3D TILT
// ============================================

function setup3DTilt() {
    const cards = document.querySelectorAll('.top-skill-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(500px) rotateX(0) rotateY(0) scale(1)';
        });
    });
}

// ============================================
// INITIALIZE EVERYTHING
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for everything to render
    setTimeout(() => {
        animateCounters();
        animateSkillBars();
        revealOnScroll();
        setupProjectFilters();
        setupTimeline();
        setupContactForm();
        setup3DTilt();
    }, 500);
});

// ============================================
// RE-ANIMATE ON SCROLL (for skill bars)
// ============================================

const skillSection = document.querySelector('#about');
if (skillSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(skillSection);
}

// ============================================
// SMOOTH SCROLL FOR NAV LINKS
// ============================================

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

console.log('🚀 Muhammad Bin Sajjad Profile Loaded!');
console.log('💻 Age: 12 | Experience: 3+ Years');
console.log('🎨 Built with ❤️ by Muhammad Bin Sajjad');
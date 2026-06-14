// ============================================
// Helium AI — Interactive Features
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initNavigation();
    initScrollAnimations();
    initCounters();
    initChatDemo();
    initAgentCards();
    initMobileMenu();
});

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const nav = document.querySelector('.nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add shadow on scroll
        if (currentScroll > 50) {
            nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
        } else {
            nav.style.boxShadow = 'none';
        }
        
        // Hide/show on scroll direction
        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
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
}

// ============================================
// Mobile Menu
// ============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if (!menuBtn) return;
    
    let isOpen = false;
    
    menuBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        
        if (isOpen) {
            // Create mobile menu overlay
            const overlay = document.createElement('div');
            overlay.className = 'mobile-menu-overlay';
            overlay.innerHTML = `
                <div class="mobile-menu-content">
                    <button class="mobile-menu-close">&times;</button>
                    <nav class="mobile-nav">
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How it Works</a>
                        <a href="#pricing">Pricing</a>
                        <a href="#docs">Docs</a>
                    </nav>
                    <div class="mobile-actions">
                        <a href="#" class="btn btn-ghost">Sign In</a>
                        <a href="#" class="btn btn-primary">Get Started</a>
                    </div>
                </div>
            `;
            
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';
            
            // Animate in
            requestAnimationFrame(() => {
                overlay.style.opacity = '1';
                overlay.querySelector('.mobile-menu-content').style.transform = 'translateX(0)';
            });
            
            // Close button
            overlay.querySelector('.mobile-menu-close').addEventListener('click', closeMobileMenu);
            
            // Close on link click
            overlay.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', closeMobileMenu);
            });
            
            // Close on backdrop click
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) closeMobileMenu();
            });
            
        } else {
            closeMobileMenu();
        }
    });
    
    function closeMobileMenu() {
        const overlay = document.querySelector('.mobile-menu-overlay');
        if (overlay) {
            overlay.style.opacity = '0';
            overlay.querySelector('.mobile-menu-content').style.transform = 'translateX(100%)';
            setTimeout(() => {
                overlay.remove();
                document.body.style.overflow = '';
            }, 300);
        }
        isOpen = false;
    }
}

// Add mobile menu styles dynamically
const mobileMenuStyles = document.createElement('style');
mobileMenuStyles.textContent = `
    .mobile-menu-overlay {
        position: fixed;
        inset: 0;
        background: rgba(10, 10, 15, 0.95);
        backdrop-filter: blur(20px);
        z-index: 2000;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .mobile-menu-content {
        position: absolute;
        right: 0;
        top: 0;
        bottom: 0;
        width: 80%;
        max-width: 320px;
        background: #12121a;
        padding: 2rem;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        display: flex;
        flex-direction: column;
    }
    
    .mobile-menu-close {
        align-self: flex-end;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        margin-bottom: 2rem;
    }
    
    .mobile-nav {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .mobile-nav a {
        color: #a0a0b0;
        font-size: 1.25rem;
        font-weight: 500;
        transition: color 0.2s;
    }
    
    .mobile-nav a:hover {
        color: white;
    }
    
    .mobile-actions {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    
    .mobile-actions .btn {
        width: 100%;
        justify-content: center;
    }
`;
document.head.appendChild(mobileMenuStyles);

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Add stagger delay for grid items
                const parent = entry.target.parentElement;
                if (parent && parent.classList.contains('features-grid')) {
                    const siblings = [...parent.children];
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.feature-card, .step, .stat').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

// ============================================
// Counter Animation
// ============================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-value');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.dataset.count);
                const isDecimal = target % 1 !== 0;
                const duration = 2000;
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const current = target * easeOutQuart;
                    
                    if (isDecimal) {
                        counter.textContent = current.toFixed(1);
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString();
                    }
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
                    }
                }
                
                requestAnimationFrame(updateCounter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ============================================
// Chat Demo Animation
// ============================================
function initChatDemo() {
    const chatMessages = document.querySelector('.chat-messages');
    if (!chatMessages) return;
    
    const messages = [
        {
            type: 'ai',
            text: 'Great! I\'ll create a task management app with team collaboration. Let me gather the requirements...',
            delay: 1500
        },
        {
            type: 'ai',
            text: '✓ Requirements document created\n✓ Database schema designed\n✓ API endpoints planned',
            delay: 3000
        },
        {
            type: 'ai',
            text: 'Alex (Architect) is now designing the system architecture...',
            delay: 4500
        }
    ];
    
    let messageIndex = 0;
    
    function addMessage(message) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message message-${message.type}`;
        
        if (message.type === 'ai') {
            msgDiv.innerHTML = `
                <div class="message-avatar">
                    <svg viewBox="0 0 32 32" fill="none">
                        <rect width="32" height="32" rx="8" fill="#6366f1" fill-opacity="0.2"/>
                        <path d="M16 8c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" fill="#6366f1"/>
                    </svg>
                </div>
                <div class="message-content">
                    <p>${message.text}</p>
                </div>
            `;
        } else {
            msgDiv.innerHTML = `
                <div class="message-content">
                    <p>${message.text}</p>
                </div>
            `;
        }
        
        chatMessages.appendChild(msgDiv);
        msgDiv.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Simulate incoming messages
    messages.forEach((msg, index) => {
        setTimeout(() => {
            addMessage(msg);
        }, msg.delay);
    });
}

// ============================================
// Agent Cards Interaction
// ============================================
function initAgentCards() {
    const agentCards = document.querySelectorAll('.agent-card');
    
    agentCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add glow effect to connections
            const lines = document.querySelectorAll('.connection-line');
            lines.forEach(line => {
                line.style.strokeWidth = '3';
                line.style.filter = 'drop-shadow(0 0 8px rgba(99, 102, 241, 0.8))';
            });
        });
        
        card.addEventListener('mouseleave', () => {
            // Remove glow effect
            const lines = document.querySelectorAll('.connection-line');
            lines.forEach(line => {
                line.style.strokeWidth = '';
                line.style.filter = '';
            });
        });
    });
}

// ============================================
// Parallax Effect for Orbs
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const orbs = document.querySelectorAll('.gradient-orb');
    
    orbs.forEach((orb, index) => {
        const speed = 0.1 + (index * 0.05);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// Button Ripple Effect
// ============================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            width: 100px;
            height: 100px;
            left: ${x - 50}px;
            top: ${y - 50}px;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyles);

// ============================================
// Typing Effect for Hero (Optional enhancement)
// ============================================
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// Keyboard Shortcuts
// ============================================
document.addEventListener('keydown', (e) => {
    // Cmd/Ctrl + K to focus search (if we had one)
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Could open a command palette here
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        const overlay = document.querySelector('.mobile-menu-overlay');
        if (overlay) {
            overlay.querySelector('.mobile-menu-close').click();
        }
    }
});

// ============================================
// Performance: Reduce animations on low-power devices
// ============================================
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--transition-base', '0ms');
    document.documentElement.style.setProperty('--transition-slow', '0ms');
}

// ============================================
// Console Easter Egg
// ============================================
console.log('%c🚀 Helium AI', 'font-size: 24px; font-weight: bold; color: #6366f1;');
console.log('%cYour multi-agent dev team is ready.', 'font-size: 14px; color: #a0a0b0;');
console.log('%cBuilt with ❤️ by the Helium team', 'font-size: 12px; color: #6b6b7b;');
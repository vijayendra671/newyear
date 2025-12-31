// ====== ENHANCED ANIMATIONS & EFFECTS ======

// Create Floating Hearts Background
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;
    
    const heartSymbols = ['💕', '💖', '💗', '💝', '💘', '❤️', '💓', '💞'];
    const heartCount = 6; // fewer hearts to keep background lighter
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
        heart.style.animationDelay = Math.random() * 5 + 's';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        container.appendChild(heart);
    }
}

// Ripple Effect on Click
function initializeRippleEffects() {
    document.querySelectorAll('.btn, .hamper-card, .revealer-box, .quote-card, .gallery-item').forEach(element => {
        element.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Scroll-triggered Animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('bounce-in');
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animations
    setTimeout(() => {
        document.querySelectorAll('.gallery-item, .quote-card, .hamper-card, .collage-item, .revealer-box').forEach(el => {
            observer.observe(el);
        });
    }, 100);
}

// Sparkle Effect Generator
function createSparkles(element) {
    const sparkleCount = 8;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('span');
        sparkle.textContent = '✨';
        sparkle.style.position = 'absolute';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.fontSize = Math.random() * 20 + 15 + 'px';
        sparkle.style.animation = 'magicSparkle 1.2s ease-out';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        
        element.style.position = 'relative';
        element.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1200);
    }
}

// Enhanced Confetti Effect
function createEnhancedConfetti() {
    const confettiCount = 100;
    const colors = ['#ff6b9d', '#c44569', '#ffd89b', '#667eea', '#764ba2', '#f093fb', '#f5576c'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 12 + 5 + 'px';
        confetti.style.height = Math.random() * 12 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-30px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        const xMovement = (Math.random() - 0.5) * 400;
        const rotation = Math.random() * 1080;
        
        confetti.animate([
            { 
                transform: 'translateY(0px) translateX(0px) rotate(0deg) scale(1)', 
                opacity: confetti.style.opacity 
            },
            { 
                transform: `translateY(${window.innerHeight + 100}px) translateX(${xMovement}px) rotate(${rotation}deg) scale(0.5)`, 
                opacity: 0 
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }
    
    // Play celebration sound
    playRevealSound();
}

// Fireworks Effect
function createFireworks(x, y) {
    const particleCount = 30;
    const colors = ['#ff6b9d', '#ffd89b', '#667eea', '#fff'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = Math.random() * 150 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Initialize all effects
window.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    initializeRippleEffects();
    addScrollAnimations();
    
    // Add sparkles to special elements
    document.querySelectorAll('.year-display, h2, .section-title').forEach(el => {
        el.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
    
    // Add fireworks on triple click
    let clickCount = 0;
    let clickTimer;
    
    document.addEventListener('click', function(e) {
        clickCount++;
        
        clearTimeout(clickTimer);
        
        if (clickCount === 3) {
            createFireworks(e.clientX, e.clientY);
            createEnhancedConfetti();
            clickCount = 0;
        } else {
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 500);
        }
    });
    
});

// Cursor Trail Effect
function createCursorTrail() {
    let trails = [];
    const maxTrails = 15;
    
    document.addEventListener('mousemove', function(e) {
        if (trails.length >= maxTrails) {
            const oldTrail = trails.shift();
            if (oldTrail && oldTrail.parentNode) {
                oldTrail.remove();
            }
        }
        
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.width = '8px';
        trail.style.height = '8px';
        trail.style.borderRadius = '50%';
        trail.style.background = 'radial-gradient(circle, rgba(255, 107, 157, 0.8), transparent)';
        trail.style.left = e.clientX - 4 + 'px';
        trail.style.top = e.clientY - 4 + 'px';
        trail.style.pointerEvents = 'none';
        trail.style.zIndex = '9998';
        trail.style.transition = 'all 0.5s ease-out';
        
        document.body.appendChild(trail);
        trails.push(trail);
        
        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(2)';
            setTimeout(() => trail.remove(), 500);
        }, 100);
    });
}

// Enhanced Reveal Effects
document.addEventListener('DOMContentLoaded', function() {
    // Add extra celebration on hamper reveal
    const originalRevealHamper = window.revealHamper;
    window.revealHamper = function(element) {
        if (originalRevealHamper) originalRevealHamper(element);
        else element.classList.toggle('revealed');
        
        createEnhancedConfetti();
        createSparkles(element);
        playRevealSound();
    };
    
    // Add extra effects on revealer toggle
    const originalToggleRevealer = window.toggleRevealer;
    window.toggleRevealer = function(element) {
        if (originalToggleRevealer) originalToggleRevealer(element);
        else element.classList.toggle('revealed');
        
        createSparkles(element);
        playRevealSound();
    };
});

console.log('%c🎆 ENHANCED ANIMATIONS LOADED! 🎆', 'font-size: 16px; color: #ff6b9d; font-weight: bold;');
console.log('%cTriple-click anywhere for FIREWORKS! ✨', 'font-size: 12px; color: #667eea;');

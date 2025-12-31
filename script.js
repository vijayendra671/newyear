// Slideshow Functions
let slideIndex = 1;
let slideTimer;

// Initialize slideshow
window.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        showSlide(slideIndex);
        autoSlide();
    }

    // Schedule the midnight celebration for Jan 1, 2026
    scheduleNewYearAnimation();
});

function changeSlide(n) {
    clearTimeout(slideTimer);
    showSlide(slideIndex += n);
    autoSlide();
}

function currentSlide(n) {
    clearTimeout(slideTimer);
    showSlide(slideIndex = n);
    autoSlide();
}

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    
    slides.forEach(slide => {
        slide.classList.remove('active');
        slide.style.display = 'none';
    });
    
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[slideIndex - 1].style.display = 'block';
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
}

function autoSlide() {
    slideTimer = setTimeout(() => {
        slideIndex++;
        showSlide(slideIndex);
        autoSlide();
    }, 4000); // Change slide every 4 seconds
}

// Hamper Reveal Function
function revealHamper(element) {
    element.classList.toggle('revealed');
    createConfetti();
    playRevealSound();
}

// Revealer Toggle Function
function toggleRevealer(element) {
    element.classList.toggle('revealed');
    playRevealSound();
}

// Play Reveal Sound Effect (optional)
function playRevealSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Time Display Update
function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const timeDisplay = document.getElementById('timeDisplay');
    if (timeDisplay) {
        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
    }
}

// Midnight New Year animation trigger (Jan 1, 2026 at 00:00)
let newYearAnimationShown = false;

function scheduleNewYearAnimation() {
    const now = new Date();
    const target = new Date('2026-01-01T00:00:00');
    const gracePeriodEnd = new Date('2026-01-01T02:00:00'); // show if user opens within 2 hours after midnight

    if (now >= target && now <= gracePeriodEnd) {
        triggerNewYearAnimation();
        return;
    }

    if (now < target) {
        const delay = target.getTime() - now.getTime();
        setTimeout(triggerNewYearAnimation, delay);
    }
}

function triggerNewYearAnimation() {
    if (newYearAnimationShown) return;
    newYearAnimationShown = true;

    const overlay = document.createElement('div');
    overlay.className = 'ny-overlay';
    overlay.innerHTML = `
        <div class="ny-content">
            <div class="ny-title gradient-text">Happy New Year 2026!</div>
            <div class="ny-subtitle">Love, laughter, fireworks, and us together forever.</div>
        </div>
    `;
    document.body.appendChild(overlay);

    // Animate letters for title and subtitle
    animateLetters(overlay.querySelector('.ny-title'), 35);
    animateLetters(overlay.querySelector('.ny-subtitle'), 20, 400);

    // Fire celebratory effects
    createConfetti();
    playRevealSound();

    // Auto-hide after a few seconds
    setTimeout(() => {
        overlay.classList.add('ny-hide');
        setTimeout(() => overlay.remove(), 800);
    }, 5200);
}

// Utility: animate text by splitting into letters
function animateLetters(element, delayStep = 30, initialDelay = 0) {
    if (!element) return;
    const text = element.textContent;
    element.textContent = '';
    text.split('').forEach((char, idx) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.className = 'ny-letter';
        span.style.animationDelay = `${initialDelay + idx * delayStep}ms`;
        element.appendChild(span);
    });
}

// Update time every second
setInterval(updateTime, 1000);
updateTime();

// Scroll to Top Function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference
window.addEventListener('DOMContentLoaded', function() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
});

// Create Floating Particles
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 5 + 2;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = left + '%';
        particle.style.top = top + '%';
        particle.style.background = `rgba(${Math.random() * 255},${Math.random() * 255},${Math.random() * 255}, 0.5)`;
        particle.style.borderRadius = '50%';
        particle.style.animation = `float ${duration}s linear ${delay}s infinite`;
        
        particlesContainer.appendChild(particle);
    }
}

// Add Float Animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes float {
        0% {
            transform: translateY(0px) translateX(0px);
            opacity: 1;
        }
        100% {
            transform: translateY(-${window.innerHeight}px) translateX(${Math.random() * 200 - 100}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

createParticles();

// Smooth Scroll Behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add Parallax Effect on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        header.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
});

// Image Intersection Observer for Lazy Loading Effect
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.animation = 'fadeIn 1s ease-out';
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('.photo-wrapper img').forEach(img => {
    imageObserver.observe(img);
});

// Confetti Effect on Click (Celebration)
function createConfetti() {
    const confettiPieces = 50;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        document.body.appendChild(confetti);
        
        const duration = Math.random() * 3 + 2;
        const xMovement = (Math.random() - 0.5) * 200;
        
        confetti.animate([
            { transform: 'translateY(0px) translateX(0px) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) translateX(${xMovement}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

function getRandomColor() {
    const colors = ['#ff6b9d', '#c44569', '#ffd89b', '#667eea', '#764ba2', '#f093fb'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Add click event for confetti
document.addEventListener('click', function(e) {
    // Only trigger confetti on specific elements or double click
    if (e.detail === 2) {
        createConfetti();
    }
});

// Keyboard shortcut for confetti (press 'C')
document.addEventListener('keydown', function(e) {
    if (e.key.toLowerCase() === 'c') {
        createConfetti();
    }
});

// Smooth animations on page load
window.addEventListener('load', function() {
    console.log('🎉 Welcome to 2026! Double-click anywhere for confetti! Press C for celebration!');
    
    // Add entrance animation to main elements
    const elements = document.querySelectorAll('.gallery-item, .message-section, .countdown-section');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `fadeInUp 1s ease-out ${0.2 * index}s forwards`;
    });
});

// Mouse Movement Effect on Gallery
const gallery = document.querySelector('.gallery-container');
if (gallery) {
    gallery.addEventListener('mousemove', function(e) {
        const items = document.querySelectorAll('.gallery-item');
        const centerX = gallery.offsetWidth / 2;
        const centerY = gallery.offsetHeight / 2;
        
        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const itemCenterX = rect.left + rect.width / 2;
            const itemCenterY = rect.top + rect.height / 2;
            
            const angleX = (e.clientY - itemCenterY) * 0.05;
            const angleY = (e.clientX - itemCenterX) * 0.05;
            
            item.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.02)`;
        });
    });
    
    gallery.addEventListener('mouseleave', function() {
        const items = document.querySelectorAll('.gallery-item');
        items.forEach(item => {
            item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            item.style.transition = 'transform 0.3s ease-out';
        });
    });
}

// Responsive Particle Count
function adjustParticleCount() {
    if (window.innerWidth < 768) {
        // Remove particles on smaller screens for better performance
        const particles = document.querySelectorAll('.particle');
        particles.forEach(p => p.remove());
    }
}

window.addEventListener('resize', adjustParticleCount);

// Add Page Visibility Change Handler
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        console.log('See you soon! 👋');
    } else {
        console.log('Welcome back! 🎉');
        updateTime();
    }
});

// Enhance Gallery Items with Sound (Optional)
document.querySelectorAll('.photo-wrapper').forEach(wrapper => {
    wrapper.addEventListener('mouseenter', function() {
        // Add subtle scale animation on hover
        this.style.transform = 'scale(1.05)';
    });
    
    wrapper.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Initialize with a welcome message
console.log('%c🎉 HAPPY NEW YEAR 2026! 🎉', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cHere\'s to love, dreams, and endless adventures together! 💕', 'font-size: 14px; color: #c44569;');

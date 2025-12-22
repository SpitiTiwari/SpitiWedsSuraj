// ================================
// Countdown Timer
// ================================
function updateCountdown() {
    // Wedding date: February 21st, 2026, 8:00 PM
    const weddingDate = new Date('2026-02-21T20:00:00').getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const timeRemaining = weddingDate - now;
        
        // Calculate time units
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        // Update DOM
        document.getElementById('days').textContent = padNumber(days);
        document.getElementById('hours').textContent = padNumber(hours);
        document.getElementById('minutes').textContent = padNumber(minutes);
        document.getElementById('seconds').textContent = padNumber(seconds);
        
        // Stop countdown when wedding day arrives
        if (timeRemaining < 0) {
            clearInterval(timer);
            document.getElementById('countdown').innerHTML = '<div style="text-align: center; grid-column: 1/-1; font-size: 1.8rem; color: var(--primary-burgundy); font-family: \'Playfair Display\', serif;">🎉 The Big Day Is Here! 🎉</div>';
        }
    }, 1000);
}

// Pad numbers with leading zero
function padNumber(num) {
    return num < 10 ? `0${num}` : num;
}

// ================================
// Fireworks Animation
// ================================
function createFireworks(x, y) {
    const container = document.getElementById('fireworks-container');
    const colors = ['#d4af37', '#f4d03f', '#b76e79', '#ff69b4', '#ffd700', '#c0c0c0'];
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'firework-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random explosion direction
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 5 + Math.random() * 10;
        const tx = Math.cos(angle) * velocity * 100;
        const ty = Math.sin(angle) * velocity * 100;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => particle.remove(), 1500);
    }
}

// ================================
// Flower Petals Animation
// ================================
function createFlowerPetals() {
    const container = document.getElementById('flower-petals-container');
    const petals = ['🌹', '🌸', '🌺', '💐', '🌷'];
    const petalCount = 25;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = petals[Math.floor(Math.random() * petals.length)];
        
        const randomX = Math.random() * window.innerWidth;
        const randomDelay = Math.random() * 2;
        const randomDuration = 4 + Math.random() * 2;
        
        petal.style.left = randomX + 'px';
        petal.style.top = '-50px';
        petal.style.animationDelay = randomDelay + 's';
        petal.style.animationDuration = randomDuration + 's';
        
        container.appendChild(petal);
        
        // Remove petal after animation
        setTimeout(() => petal.remove(), (randomDelay + randomDuration) * 1000);
    }
}

// ================================
// Scroll-based Fireworks
// ================================
let lastFireworkTime = 0;
const fireworksFrequency = 2000; // Fireworks every 2 seconds during scroll

window.addEventListener('scroll', () => {
    const now = Date.now();
    
    // Create fireworks at intervals during scroll
    if (now - lastFireworkTime > fireworksFrequency) {
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * (window.innerHeight / 2) + 100;
        createFireworks(randomX, randomY);
        lastFireworkTime = now;
    }
    
    // Trigger extra fireworks near wedding venue section
    const weddingVenue = document.getElementById('wedding-venue');
    if (weddingVenue) {
        const rect = weddingVenue.getBoundingClientRect();
        
        // If scrolled to wedding venue, create celebration fireworks
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            if (now - lastFireworkTime > 1500) {
                createFireworks(window.innerWidth / 2, rect.top + rect.height / 2);
                lastFireworkTime = now;
            }
        }
    }
});

// ================================
// RSVP Form Handler with Formspree Integration
// ================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize countdown
    updateCountdown();
    
    // RSVP Form submission
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpMessage = document.getElementById('rsvpMessage');
    
    rsvpForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(rsvpForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            guests: formData.get('guests'),
            dietary: formData.get('dietary'),
            timestamp: new Date().toISOString()
        };
        
        // Validate form
        if (!data.name || !data.email || !data.phone || !data.guests) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        try {
            // Submit to Formspree (or save locally)
            // For local storage backup
            const existingRsvps = JSON.parse(localStorage.getItem('rsvps') || '[]');
            existingRsvps.push(data);
            localStorage.setItem('rsvps', JSON.stringify(existingRsvps));
            
            // Trigger flower petals celebration
            createFlowerPetals();
            
            // Show success message
            showMessage(`Thank you, ${data.name}! Your RSVP has been received. We can't wait to celebrate with you! 💕`, 'success');
            
            // Reset form
            rsvpForm.reset();
            
            // Log to console for verification
            console.log('RSVP Data:', data);
            console.log('All RSVPs:', existingRsvps);
            
            // Scroll to wedding venue after RSVP
            setTimeout(() => {
                const weddingVenue = document.getElementById('wedding-venue');
                if (weddingVenue) {
                    weddingVenue.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 2000);
            
        } catch (error) {
            console.error('Error processing RSVP:', error);
            showMessage('An error occurred. Please try again.', 'error');
        }
    });
    
    // Function to show messages
    function showMessage(message, type) {
        rsvpMessage.textContent = message;
        rsvpMessage.className = `rsvp-message ${type}`;
        
        // Auto-hide success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                rsvpMessage.className = 'rsvp-message';
            }, 5000);
        }
    }
});

// ================================
// Smooth Scroll Animation
// ================================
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

// ================================
// Intersection Observer for Staggered Animations
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add delay based on element index for staggered effect
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// ================================
// Parallax Effect for Hero Section
// ================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && heroImage) {
        const scrollY = window.scrollY;
        const heroHeight = hero.offsetHeight;
        
        if (scrollY < heroHeight) {
            // Apply parallax effect
            heroImage.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    }
});

// ================================
// Mobile Menu Responsive Behavior
// ================================
window.addEventListener('resize', () => {
    // Adjust animations on resize if needed
    const width = window.innerWidth;
    
    if (width < 768) {
        // Mobile-specific adjustments
        document.body.style.fontSize = '16px';
    } else {
        document.body.style.fontSize = '16px';
    }
});
// Add sparkle effects on page load
document.addEventListener('DOMContentLoaded', () => {
    createGoldenParticles();
    addTableInteractivity();
    addScrollAnimations();
    handleScrollIndicator();
    initializePopups(); // Initialize popup functionality
    initializePulsingAge(); // Initialize pulsing effect for age badge
    
    // Priority sequence: first scroll indicator, then confetti
    showScrollIndicatorWithFade();
});

// Show scroll indicator with smooth fade-in effect
function showScrollIndicatorWithFade() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (!scrollIndicator) return;
    
    // Show scroll indicator with fade-in after a short delay
    setTimeout(() => {
        scrollIndicator.style.opacity = '1';
        
        // After scroll indicator is visible, show confetti with more pieces
        setTimeout(() => {
            createConfetti();
        }, 800); // Wait a bit after fade-in, then show confetti
        
    }, 1000); // Initial delay before showing scroll indicator
}

// Handle scroll indicator visibility
function handleScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (!scrollIndicator) return;
    
    // Hide indicator when user scrolls down
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });
    
    // Smooth scroll when clicked
    scrollIndicator.addEventListener('click', () => {
        document.querySelector('.seating-section').scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// Create floating golden particles
function createGoldenParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: #FFD700;
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            opacity: ${Math.random() * 0.5 + 0.3};
            animation: float ${Math.random() * 10 + 5}s infinite ease-in-out;
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        `;
        hero.appendChild(particle);
    }
    
    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translate(0, 0) scale(1);
            }
            25% {
                transform: translate(10px, -20px) scale(1.1);
            }
            50% {
                transform: translate(-10px, -40px) scale(0.9);
            }
            75% {
                transform: translate(15px, -20px) scale(1.05);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize pulsing effect for age badge
function initializePulsingAge() {
    const ageBadge = document.querySelector('.age-badge');
    
    if (!ageBadge) return;
    
    // Add pulsing class to the age badge
    ageBadge.classList.add('pulsing-badge');
    
    // Enhanced click event for age badge
    ageBadge.addEventListener('click', () => {
        // Remove pulsing temporarily when clicked
        ageBadge.classList.add('clicked');
        
        // Create extra confetti on click
        createConfetti();
        
        // Reset animation after click
        setTimeout(() => {
            ageBadge.classList.remove('clicked');
        }, 600);
    });
    
    // Add pulsing animation styles
    const style = document.createElement('style');
    style.textContent = `
        .age-badge.pulsing-badge {
            animation: pulse-glow 2s ease-in-out infinite;
            cursor: pointer;
            position: relative;
            overflow: visible;
        }
        
        .age-badge.pulsing-badge::before {
            content: '';
            position: absolute;
            top: -10px;
            left: -10px;
            right: -10px;
            bottom: -10px;
            background: radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            animation: pulse-ring 2s ease-in-out infinite;
            z-index: -1;
        }
        
        .age-badge.pulsing-badge::after {
            content: '✨';
            position: absolute;
            top: -15px;
            right: -15px;
            font-size: 1.2rem;
            animation: sparkle-rotate 3s linear infinite;
            transform-origin: center;
        }
        
        @keyframes pulse-glow {
            0%, 100% {
                transform: scale(1);
                box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
            }
            50% {
                transform: scale(1.1);
                box-shadow: 0 0 30px rgba(255, 215, 0, 0.8), 0 0 50px rgba(255, 215, 0, 0.4);
            }
        }
        
        @keyframes pulse-ring {
            0%, 100% {
                transform: scale(0.8);
                opacity: 0.8;
            }
            50% {
                transform: scale(1.2);
                opacity: 0.3;
            }
        }
        
        @keyframes sparkle-rotate {
            0% {
                transform: rotate(0deg);
                opacity: 0.6;
            }
            25% {
                opacity: 1;
            }
            50% {
                transform: rotate(180deg);
                opacity: 0.6;
            }
            75% {
                opacity: 1;
            }
            100% {
                transform: rotate(360deg);
                opacity: 0.6;
            }
        }
        
        .age-badge.clicked {
            animation: click-burst 0.6s ease-out;
        }
        
        @keyframes click-burst {
            0% {
                transform: scale(1.1);
            }
            30% {
                transform: scale(1.3);
                box-shadow: 0 0 40px rgba(255, 215, 0, 1), 0 0 70px rgba(255, 215, 0, 0.6);
            }
            100% {
                transform: scale(1);
                box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
            }
        }
        
        /* Mobile optimizations for pulsing badge */
        @media (max-width: 768px) {
            .age-badge.pulsing-badge::after {
                font-size: 1rem;
                top: -12px;
                right: -12px;
            }
            
            @keyframes pulse-glow {
                0%, 100% {
                    transform: scale(1);
                    box-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
                }
                50% {
                    transform: scale(1.08);
                    box-shadow: 0 0 25px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.4);
                }
            }
        }
    `;
    document.head.appendChild(style);
}

// Add interactivity to tables
function addTableInteractivity() {
    const tables = document.querySelectorAll('.table');
    
    tables.forEach(table => {
        // Hover effect with sparkles
        table.addEventListener('mouseenter', () => {
            createSparkles(table);
        });
    });
    
    // Add active state styling
    const style = document.createElement('style');
    style.textContent = `
        .table.active {
            border-color: #FFD700 !important;
            background: linear-gradient(135deg, #2a2a2a 0%, #D4AF37 100%) !important;
            box-shadow: 0 20px 60px rgba(255, 215, 0, 0.5) !important;
            transform: scale(1.1);
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 215, 0, 0.5);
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
        
        .sparkle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: #FFD700;
            border-radius: 50%;
            pointer-events: none;
            animation: sparkle-animation 1s ease-out forwards;
        }
        
        @keyframes sparkle-animation {
            0% {
                transform: translate(0, 0) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(var(--tx), var(--ty)) scale(1);
                opacity: 0;
            }
        }
        
        /* Guest item animations */
        .guest-item {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.3s ease, transform 0.3s ease;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Create ripple effect
function createRipple(e, element) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Create sparkles on hover
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const sparkleCount = 5;
    
    for (let i = 0; i < sparkleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        const angle = (Math.PI * 2 * i) / sparkleCount;
        const distance = 60 + Math.random() * 40;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        sparkle.style.setProperty('--tx', tx + 'px');
        sparkle.style.setProperty('--ty', ty + 'px');
        sparkle.style.left = rect.width / 2 + 'px';
        sparkle.style.top = rect.height / 2 + 'px';
        
        element.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
}

// Add scroll animations
function addScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe tables
    document.querySelectorAll('.table').forEach((table, index) => {
        table.style.opacity = '0';
        table.style.animationDelay = `${index * 0.1}s`;
        observer.observe(table);
    });
    
    // Observe other elements
    document.querySelectorAll('.stat-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
}

// Add confetti effect on age badge click
document.querySelector('.age-badge')?.addEventListener('click', () => {
    createConfetti();
});

// Smooth scroll removed from here (now in handleScrollIndicator)

function createConfetti() {
    const colors = ['#FFD700', '#D4AF37', '#FFF4CC', '#FFED4E', '#B8860B'];
    const confettiCount = 100; // Doubled the confetti count
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        // Vary confetti sizes more
        const size = Math.random() * 12 + 4; // 4px to 16px
        const fallDuration = Math.random() * 4 + 2; // 2s to 6s
        
        confetti.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -30px;
            opacity: ${Math.random() * 0.8 + 0.4};
            transform: rotate(${Math.random() * 360}deg);
            animation: confetti-fall ${fallDuration}s linear forwards;
            z-index: 50;
            pointer-events: none;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'}; // Mix of circles and squares
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, fallDuration * 1000 + 1000);
    }
    
    // Add confetti animation - check if style already exists
    if (!document.querySelector('#confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes confetti-fall {
                to {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Guest data for each table
const tableGuestData = {
    'family': {
        name: 'FAMILY',
        guests: ['Mamma Gabriella', 'Nonna Uccia', 'Aurora', 'Melissa', 'Antonio', 'Zia Claudia', 'Cristina', 'Valentina']
    },
    'soccer': {
        name: 'SOCCER',
        guests: ['Cicco', 'Sanità', 'Massimo Romano', 'Igor', 'Mirketto', 'D\'Agostino', 'Feraru', 'Lombardo']
    },
    'salento': {
        name: 'SALENTO',
        guests: ['Danilo', 'Armando', 'Rametta', 'Colizi', 'De Pascalis', 'Papo', 'Karol', 'Verardi', 'Perrone G.', 'Campa', 'Perrone A.', 'Cancelli', 'Giovanna', 'Agostina', 'Selene', 'Chiara']
    },
    'ercafa': {
        name: 'ER CAFA',
        guests: ['Cafa', 'Seve', 'Gabry', 'Christian', 'Tiziano', 'Agostini']
    },
    'oldschool': {
        name: 'OLD SCHOOL',
        guests: ['Shani', 'Leonardo', 'Luca', 'Cristian', 'Andrea', 'Ariele']
    },
    'class': {
        name: 'CLASS',
        guests: ['Carlotta', 'Singh', 'Fusco', 'Perinelli', 'Bersa', 'Moriconi', 'Colangeli', 'Eleonora', 'Rossi']
    }
};

// Initialize popup functionality
function initializePopups() {
    const tables = document.querySelectorAll('.table[data-table]');
    const popup = document.getElementById('tablePopup');
    const popupTableName = document.getElementById('popupTableName');
    const guestsList = document.getElementById('guestsList');
    const closePopup = document.getElementById('closePopup');
    
    // Add click event to each table
    tables.forEach(table => {
        table.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const tableId = table.getAttribute('data-table');
            const tableData = tableGuestData[tableId];
            
            if (tableData) {
                showPopup(tableData, popupTableName, guestsList, popup);
            }
        });
    });
    
    // Close popup events
    closePopup.addEventListener('click', () => hidePopup(popup));
    
    // Close popup when clicking outside
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            hidePopup(popup);
        }
    });
    
    // Close popup with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup.classList.contains('active')) {
            hidePopup(popup);
        }
    });
}

// Show popup with guest list
function showPopup(tableData, popupTableName, guestsList, popup) {
    // Set table name
    popupTableName.textContent = tableData.name;
    
    // Clear previous guest list
    guestsList.innerHTML = '';
    
    // Add guests to the list
    tableData.guests.forEach((guest, index) => {
        const guestItem = document.createElement('div');
        guestItem.className = 'guest-item';
        guestItem.innerHTML = `
            <span class="guest-number">${index + 1}</span>
            ${guest}
        `;
        
        // Add a slight delay for each guest item animation
        guestItem.style.animationDelay = `${index * 0.1}s`;
        guestsList.appendChild(guestItem);
    });
    
    // Show popup with animation
    popup.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Add entrance animation to guest items
    setTimeout(() => {
        const guestItems = guestsList.querySelectorAll('.guest-item');
        guestItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 200);
}

// Hide popup
function hidePopup(popup) {
    popup.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
    
    // Clear guest list after animation
    setTimeout(() => {
        const guestsList = document.getElementById('guestsList');
        if (guestsList) {
            guestsList.innerHTML = '';
        }
    }, 300);
}

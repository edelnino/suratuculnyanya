document.addEventListener('DOMContentLoaded', () => {
    // === Login Page Logic ===
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        // Generate initial background hearts
        createHearts('loginHearts', 15);

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim().toLowerCase();
            const password = document.getElementById('password').value;
            const errorMsg = document.getElementById('errorMessage');

            // Reset animation
            errorMsg.style.animation = 'none';
            errorMsg.offsetHeight; /* trigger reflow */
            errorMsg.style.animation = null;

            if (username === 'gekna' && password === 'edward') {
                // Success! Redirect to main page
                errorMsg.style.color = '#ff69b4';
                errorMsg.textContent = 'Yeayy, bener! Tunggu sebentar ya... 💕';
                
                // Explode hearts
                createHearts('loginHearts', 30);
                
                setTimeout(() => {
                    window.location.href = 'main.html';
                }, 1500);
            } else {
                // Failed
                if (username !== 'gekna') {
                    errorMsg.textContent = 'Hayo, kamu siapa? Ini website khusus buat Gekna!';
                } else {
                    errorMsg.textContent = 'Passwordnya salah ih, masa lupa? 🥺';
                }
            }
        });
    }

    // === Main Page Logic ===
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    if (envelopeOverlay) {
        const flap = document.getElementById('flap');
        const openEnvelopeBtn = document.getElementById('openEnvelope');
        const letter = document.getElementById('letter');
        const closeLetterBtn = document.getElementById('closeLetter');
        const mainContent = document.getElementById('mainContent');

        // Open Envelope
        openEnvelopeBtn.addEventListener('click', () => {
            openEnvelopeBtn.classList.add('hidden');
            flap.classList.add('open');
            
            setTimeout(() => {
                letter.classList.add('out');
                createHearts('mainHearts', 20); // burst hearts when letter opens
            }, 600);
        });

        // Close Letter and show main content
        closeLetterBtn.addEventListener('click', () => {
            envelopeOverlay.style.opacity = '0';
            setTimeout(() => {
                envelopeOverlay.classList.add('hidden');
                document.body.style.overflow = 'auto'; // enable scrolling
                mainContent.classList.remove('hidden');
                
                // Keep creating hearts occasionally in main page
                setInterval(() => {
                    createSingleHeart('mainHearts');
                }, 1000);
            }, 1000);
        });

        // More Love Button Interaction
        const moreLoveBtn = document.getElementById('moreLoveBtn');
        if (moreLoveBtn) {
            moreLoveBtn.addEventListener('click', () => {
                createHearts('mainHearts', 40);
                moreLoveBtn.textContent = 'I Love You More!!! 💖';
                moreLoveBtn.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    moreLoveBtn.style.transform = 'scale(1)';
                    moreLoveBtn.textContent = 'Pencet Ini Kalau Sayang acu!';
                }, 2000);
            });
        }
    }
});

// Utility to create multiple hearts
function createHearts(containerId, count) {
    const container = document.getElementById(containerId);
    if (!container) return;

    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            createSingleHeart(containerId);
        }, i * 100);
    }
}

// Utility to create a single falling/floating heart
function createSingleHeart(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    
    // Randomize appearance
    const hearts = ['❤️', '💖', '💕', '💗', '💓', '🌸', '✨'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Randomize position and animation properties
    const leftPos = Math.random() * 100;
    const animDuration = Math.random() * 3 + 3; // 3 to 6 seconds
    const fontSize = Math.random() * 15 + 15; // 15px to 30px
    
    heart.style.left = `${leftPos}vw`;
    heart.style.animationDuration = `${animDuration}s`;
    heart.style.fontSize = `${fontSize}px`;
    
    container.appendChild(heart);
    
    // Remove after animation completes
    setTimeout(() => {
        heart.remove();
    }, animDuration * 1000);
}

const romanticMessages = [
    "Roses are red, violets are blue, my love for you is forever true! 💕",
    "Every rose tells a story of love, and ours is the most beautiful one 🌹",
    "Like a rose, your love blooms in my heart every single day 🌺",
    "You're the rose that adds fragrance to my garden of life 💐",
    "In the garden of my heart, you're the most beautiful rose 🌹",
    "Love is like a rose - beautiful, tender, and worth the thorns 💕",
    "You make my heart bloom like a thousand roses 🌸",
    "Every moment with you is as precious as a rare rose 🌹"
];

const loveMessages = [
    "You're my sunshine on a cloudy day! ☀️",
    "My heart beats for you and only you! 💗",
    "You make every day special just by being in it! ✨",
    "Forever isn't long enough with you! 💕",
    "You're my favorite hello and hardest goodbye! 🌹",
    "I fall for you more every single day! 💖",
    "You're my dream come true! 🌟",
    "Life with you is perfect! 💝"
];

let messageIndex = 0;
let typewriterInterval;

function typewriterEffect(text, element) {
    element.textContent = '';
    let index = 0;
    
    clearInterval(typewriterInterval);
    
    typewriterInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(typewriterInterval);
        }
    }, 50);
}

function initializeMessage() {
    const messageElement = document.getElementById('romanticMessage');
    typewriterEffect(romanticMessages[0], messageElement);
    
    setInterval(() => {
        messageIndex = (messageIndex + 1) % romanticMessages.length;
        typewriterEffect(romanticMessages[messageIndex], messageElement);
    }, 5000);
}

function showLoveMessage() {
    const specialMessage = document.getElementById('specialMessage');
    const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
    
    specialMessage.textContent = randomMessage;
    specialMessage.classList.add('show');
    
    createHeartBurst();
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 3000);
}

function makeRosesDance() {
    const roses = document.querySelectorAll('.floating-rose');
    roses.forEach(rose => {
        rose.classList.add('dancing');
        rose.style.animationDuration = '0.5s';
    });
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "The roses are dancing for you! 💃🕺";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        roses.forEach(rose => {
            rose.classList.remove('dancing');
            rose.style.animationDuration = '6s';
        });
        specialMessage.classList.remove('show');
    }, 3000);
}

function startRoseRain() {
    const container = document.getElementById('particleContainer');
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const rose = document.createElement('div');
            rose.className = 'particle rose-particle';
            rose.textContent = '🌹';
            rose.style.left = Math.random() * 100 + '%';
            rose.style.animationDelay = Math.random() * 2 + 's';
            rose.style.animationDuration = (3 + Math.random() * 2) + 's';
            
            container.appendChild(rose);
            
            setTimeout(() => {
                rose.remove();
            }, 5000);
        }, i * 100);
    }
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "Rose rain! Nature's love shower! 🌹🌧️";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 3000);
}

function explodeHearts() {
    createHeartBurst();
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "Heart explosion! Love is in the air! 💖💕💗";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 3000);
}

function createHeartBurst() {
    const container = document.getElementById('particleContainer');
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'particle heart-particle';
        heart.textContent = '💖';
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 5 + Math.random() * 5;
        const lifetime = 1000 + Math.random() * 1000;
        
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.setProperty('--tx', Math.cos(angle) * velocity * 50 + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * velocity * 50 + 'px');
        
        heart.style.animation = `explodeHeart ${lifetime}ms ease-out forwards`;
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, lifetime);
    }
}

function changeColors() {
    document.body.classList.add('color-change');
    const buttons = document.querySelectorAll('.rose-btn');
    buttons.forEach(btn => {
        btn.classList.add('color-change');
    });
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "Magical colors transforming your world! 🎨✨";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        document.body.classList.remove('color-change');
        buttons.forEach(btn => {
            btn.classList.remove('color-change');
        });
        specialMessage.classList.remove('show');
    }, 4000);
}

function playRomance() {
    const buttons = document.querySelectorAll('.rose-btn');
    buttons.forEach((btn, index) => {
        setTimeout(() => {
            btn.style.transform = 'scale(1.2) rotate(5deg)';
            setTimeout(() => {
                btn.style.transform = 'scale(1) rotate(0deg)';
            }, 200);
        }, index * 100);
    });
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "Playing the symphony of love! 🎵💕";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 3000);
}

function showPersonalMessage() {
    const messages = [
        "My dearest love, you are the rose that brightens my darkest days 🌹",
        "Every moment with you is written in the stars ✨",
        "You are my today and all of my tomorrows 💕",
        "In your smile, I find my favorite place 🌺",
        "Love is not finding someone to live with, it's finding someone you can't live without 💖"
    ];
    
    const specialMessage = document.getElementById('specialMessage');
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    specialMessage.innerHTML = `<div style="font-family: 'Dancing Script', cursive; font-size: 1.3rem;">${randomMessage}</div>`;
    specialMessage.classList.add('show');
    
    createEnvelopeAnimation();
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 4000);
}

function createEnvelopeAnimation() {
    const container = document.getElementById('particleContainer');
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const envelope = document.createElement('div');
            envelope.className = 'particle';
            envelope.textContent = '💌';
            envelope.style.left = Math.random() * 100 + '%';
            envelope.style.fontSize = '2rem';
            envelope.style.animation = `float ${3 + Math.random() * 2}s ease-in-out`;
            
            container.appendChild(envelope);
            
            setTimeout(() => {
                envelope.remove();
            }, 5000);
        }, i * 200);
    }
}

function addSparkles() {
    const container = document.getElementById('particleContainer');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'particle sparkle-particle';
            sparkle.textContent = '✨';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            sparkle.style.animationDuration = (2 + Math.random() * 2) + 's';
            
            container.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 4000);
        }, i * 50);
    }
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "Sparkle magic! Making everything shine! ✨💫";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 3000);
}

function createGarden() {
    const container = document.getElementById('particleContainer');
    const flowers = ['🌹', '🌺', '🌸', '🌷', '🌻', '🌼'];
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'particle';
            flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
            flower.style.left = Math.random() * 100 + '%';
            flower.style.bottom = '0px';
            flower.style.fontSize = (1.5 + Math.random() * 1.5) + 'rem';
            flower.style.animation = `growFlower ${2 + Math.random() * 2}s ease-out forwards`;
            
            container.appendChild(flower);
            
            setTimeout(() => {
                flower.remove();
            }, 4000);
        }, i * 100);
    }
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = "A beautiful garden of love blooms for you! 🌺🌹🌸";
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 4000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes explodeHeart {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes growFlower {
        0% {
            transform: translateY(100px) scale(0);
            opacity: 0;
        }
        50% {
            opacity: 1;
        }
        100% {
            transform: translateY(0) scale(1);
            opacity: 0.8;
        }
    }
`;
document.head.appendChild(style);

let isCrying = false;
let mouseX = 0;
let mouseY = 0;
let isMusicPlaying = false;
let backgroundMusic;
let musicAttempted = false;

function startMusicOnLoad() {
    const audio = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const musicPrompt = document.getElementById('musicPrompt');
    
    audio.volume = 0.3;
    
    // Force play on load
    audio.play().then(() => {
        isMusicPlaying = true;
        musicIcon.textContent = '🎵';
        musicToggle.classList.remove('muted');
        console.log('Music started on body load!');
        // Hide prompt if music starts successfully
        musicPrompt.classList.remove('show');
    }).catch(error => {
        console.log('Body load autoplay blocked:', error);
        musicIcon.textContent = '🔇';
        musicToggle.classList.add('muted');
        
        // Show the music prompt
        setTimeout(() => {
            musicPrompt.classList.add('show');
        }, 1000);
        
        // Try again after a delay
        setTimeout(() => {
            audio.play().then(() => {
                isMusicPlaying = true;
                musicIcon.textContent = '🎵';
                musicToggle.classList.remove('muted');
                musicPrompt.classList.remove('show');
                console.log('Music started on retry!');
            }).catch(e => console.log('Retry failed:', e));
        }, 500);
    });
}

function playMusicFromPrompt() {
    const audio = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    const musicPrompt = document.getElementById('musicPrompt');
    
    audio.volume = 0.3;
    
    audio.play().then(() => {
        isMusicPlaying = true;
        musicIcon.textContent = '🎵';
        musicToggle.classList.remove('muted');
        musicPrompt.classList.remove('show');
        console.log('Music started from prompt!');
        
        // Show success message
        const specialMessage = document.getElementById('specialMessage');
        specialMessage.textContent = "🎵 Romantic music is now playing! Enjoy the moment 💕";
        specialMessage.classList.add('show');
        setTimeout(() => {
            specialMessage.classList.remove('show');
        }, 3000);
        
        // Create celebration effect
        createHeartBurst();
        
    }).catch(error => {
        console.log('Prompt play failed:', error);
        
        // Show error message
        const specialMessage = document.getElementById('specialMessage');
        specialMessage.textContent = "Unable to play music. Please check your browser settings 🎵";
        specialMessage.classList.add('show');
        setTimeout(() => {
            specialMessage.classList.remove('show');
        }, 3000);
    });
}

function initializeMusic() {
    backgroundMusic = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    
    backgroundMusic.volume = 0.3;
    
    // Multiple attempts to autoplay
    const attemptAutoplay = () => {
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicIcon.textContent = '🎵';
            musicToggle.classList.remove('muted');
            console.log('Music started playing automatically');
        }).catch(error => {
            console.log('Autoplay attempt failed, retrying...', error);
            musicIcon.textContent = '🔇';
            musicToggle.classList.add('muted');
            
            // Retry after a short delay
            setTimeout(attemptAutoplay, 1000);
        });
    };
    
    // Immediate attempt
    attemptAutoplay();
    
    // Also try on window load
    window.addEventListener('load', attemptAutoplay);
    
    // Also try on document visibility change
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !isMusicPlaying) {
            attemptAutoplay();
        }
    });
    
    // Fallback: try to play on any user interaction
    const events = ['click', 'touchstart', 'keydown', 'mousemove'];
    events.forEach(eventType => {
        document.addEventListener(eventType, function initAudio() {
            if (!musicAttempted && !isMusicPlaying) {
                musicAttempted = true;
                backgroundMusic.play().then(() => {
                    isMusicPlaying = true;
                    musicIcon.textContent = '🎵';
                    musicToggle.classList.remove('muted');
                    console.log('Music started on user interaction');
                }).catch(error => {
                    console.log('Audio play failed:', error);
                });
                // Remove all event listeners after first attempt
                events.forEach(evt => document.removeEventListener(evt, initAudio));
            }
        }, { once: true });
    });
}

function toggleMusic() {
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!backgroundMusic) {
        backgroundMusic = document.getElementById('backgroundMusic');
        backgroundMusic.volume = 0.3;
    }
    
    if (isMusicPlaying) {
        backgroundMusic.pause();
        isMusicPlaying = false;
        musicIcon.textContent = '🔇';
        musicToggle.classList.add('muted');
        
        const specialMessage = document.getElementById('specialMessage');
        specialMessage.textContent = "Music muted 🔇";
        specialMessage.classList.add('show');
        setTimeout(() => {
            specialMessage.classList.remove('show');
        }, 2000);
    } else {
        backgroundMusic.play().then(() => {
            isMusicPlaying = true;
            musicIcon.textContent = '🎵';
            musicToggle.classList.remove('muted');
            
            const specialMessage = document.getElementById('specialMessage');
            specialMessage.textContent = "Music playing 🎵";
            specialMessage.classList.add('show');
            setTimeout(() => {
                specialMessage.classList.remove('show');
            }, 2000);
        }).catch(error => {
            console.log('Audio play failed:', error);
            const specialMessage = document.getElementById('specialMessage');
            specialMessage.textContent = "Unable to play music 🎵";
            specialMessage.classList.add('show');
            setTimeout(() => {
                specialMessage.classList.remove('show');
            }, 2000);
        });
    }
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    if (Math.random() < 0.02) {
        const sparkle = document.createElement('div');
        sparkle.className = 'particle sparkle-particle';
        sparkle.textContent = '✨';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '0.8rem';
        sparkle.style.animation = 'particleFall 1s linear forwards';
        
        document.getElementById('particleContainer').appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

function shyButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.proposal-buttons');
    const containerRect = container.getBoundingClientRect();
    
    const maxX = containerRect.width - 100;
    const maxY = containerRect.height - 50;
    
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;
    
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    
    const shyMessages = [
        "Hey! Don't be shy! 😊",
        "Come on, say yes! 💕",
        "Why are you running away? 🌹",
        "Give love a chance! 💖",
        "Don't be scared! 😘"
    ];
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.textContent = shyMessages[Math.floor(Math.random() * shyMessages.length)];
    specialMessage.classList.add('show');
    
    setTimeout(() => {
        specialMessage.classList.remove('show');
    }, 2000);
}

function handleYes() {
    const yesBtn = document.getElementById('noBtn');
    const noBtn = document.getElementById('noBtn');
    const proposal = document.getElementById('valentineProposal');
    
    yesBtn.classList.add('crying-yes');
    isCrying = true;
    
    noBtn.style.display = 'none';
    
    const specialMessage = document.getElementById('specialMessage');
    specialMessage.innerHTML = `
        <div style="font-family: 'Dancing Script', cursive; font-size: 1.5rem;">
            Yay! I'm so happy! 💕💖💗<br>
            <span style="font-size: 1.2rem;">Now I can't stop crying tears of joy! 😭💕</span>
        </div>
    `;
    specialMessage.classList.add('show');
    
    createHeartBurst();
    startRoseRain();
    
    proposal.querySelector('.proposal-question').textContent = "You said YES! 💕💖💗";
    
    setTimeout(() => {
        createHeartBurst();
    }, 500);
    
    setTimeout(() => {
        createHeartBurst();
    }, 1000);
}

function createTears() {
    if (!isCrying) return;
    
    const yesBtn = document.getElementById('yesBtn');
    const btnRect = yesBtn.getBoundingClientRect();
    
    for (let i = 0; i < 2; i++) {
        setTimeout(() => {
            const tear = document.createElement('div');
            tear.className = 'tear';
            tear.textContent = '💧';
            tear.style.left = (btnRect.left + btnRect.width / 2 - 10 + (Math.random() - 0.5) * 20) + 'px';
            tear.style.top = (btnRect.top + btnRect.height) + 'px';
            
            document.getElementById('particleContainer').appendChild(tear);
            
            setTimeout(() => {
                tear.remove();
            }, 2000);
        }, i * 300);
    }
}

function followCursor() {
    if (!isCrying) return;
    
    const yesBtn = document.getElementById('yesBtn');
    const btnRect = yesBtn.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    
    const angle = Math.atan2(mouseY - btnCenterY, mouseX - btnCenterX);
    const distance = Math.min(50, Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY) / 10);
    
    yesBtn.style.transform = `rotate(${angle * 180 / Math.PI}deg) scale(${1 + distance / 100})`;
    
    if (Math.random() < 0.1) {
        createTears();
    }
    
    requestAnimationFrame(followCursor);
}

function getNameFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name');
    return name ? decodeURIComponent(name) : 'Alina';
}

function updateTitleWithName() {
    const name = getNameFromURL();
    const mainTitle = document.querySelector('.main-title');
    
    if (name) {
        mainTitle.innerHTML = `Happy Rose Day 💕<br><span class="name-display">${name}</span>`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateTitleWithName();
    initializeMessage();
    initializeMusic();
    
    setInterval(() => {
        if (isCrying) {
            createTears();
        }
    }, 2000);
    
    followCursor();
});

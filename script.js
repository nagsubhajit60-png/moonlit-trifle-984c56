/* ===================================================
   ROMANTIC SURPRISE WEBSITE — JAVASCRIPT
   A love letter in code, by Subhajit for Sampurna
   =================================================== */

// ==========================================
// ★ CHANGE THE PASSWORD HERE ★
// ==========================================
const SECRET_PASSWORD = "sampurna love subha";
// ==========================================

(function () {
    'use strict';

    // --- DOM Elements ---
    const passwordScreen = document.getElementById('password-screen');
    const passwordInput = document.getElementById('password-input');
    const unlockBtn = document.getElementById('unlock-btn');
    const errorMsg = document.getElementById('error-message');
    const heartLock = document.getElementById('heart-lock');
    const lockContainer = document.getElementById('lock-container');
    const particlesCanvas = document.getElementById('particles-canvas');
    const unlockOverlay = document.getElementById('unlock-overlay');
    const burstCanvas = document.getElementById('burst-canvas');
    const welcomeMsg = document.getElementById('welcome-msg');
    const storyMsg = document.getElementById('story-msg');
    const musicMsg = document.getElementById('music-message');
    const albumPage = document.getElementById('album-page');
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const musicToggle = document.getElementById('music-toggle');
    const loveSong = document.getElementById('loveSong');

    const finalSurpriseBtn = document.getElementById('final-surprise-btn');
    const proposalScene = document.getElementById('proposal-scene');
    const proposalParticlesCanvas = document.getElementById('proposal-particles');
    const propText1 = document.getElementById('prop-text-1');
    const propText2 = document.getElementById('prop-text-2');
    const propText3 = document.getElementById('prop-text-3');
    const ringReveal = document.getElementById('ring-reveal');
    const proposalQuestion = document.getElementById('proposal-question');
    const proposalButtons = document.getElementById('proposal-buttons');
    const yesBtn = document.getElementById('yes-btn');
    const alwaysBtn = document.getElementById('always-btn');
    const finalDedication = document.getElementById('final-dedication');

    // NEW Cinematic Elements
    const nameRevealOverlay = document.getElementById('name-reveal-overlay');
    const nameLetters = document.querySelectorAll('#name-letters span');
    const nameRevealSubtext = document.getElementById('name-reveal-subtext');
    const starModal = document.getElementById('star-modal');
    const modalImgStar = document.getElementById('modal-img-star');
    const modalCaptionStar = document.getElementById('modal-caption-star');
    const modalCloseStar = document.getElementById('modal-close-star');
    const voiceBtn = document.getElementById('voice-btn');

    // Secret Dot Elements
    const secretDot = document.getElementById('secret-dot');
    const secretOverlay = document.getElementById('secret-overlay');
    const secretText = document.getElementById('secret-text');
    const secretSig = document.getElementById('secret-sig');
    /* secretLoveSong replaced by loveSong */
    const secretMusicBtn = document.getElementById('secret-music-btn');

    let secretClickCount = 0;
    let isLoveSongActive = false;
    let musicTimer = null;

    // Background Music FAB
    const bgMusicFab = document.getElementById('bg-music-toggle');
    const loveMusicTrigger = document.getElementById('love-music-trigger');
    const backgroundMusic = document.getElementById('backgroundMusic');

    // Surprise Features Elements
    const sparkleCanvas = document.getElementById('sparkle-canvas');
    const hiddenHeart = document.getElementById('hidden-note-heart');
    const loveNotePopup = document.getElementById('love-note-popup');
    const loveMeterSection = document.getElementById('love-meter-section');
    const floatingWordsContainer = document.getElementById('floating-words-container');
    const beforeLeaveBtn = document.getElementById('before-you-leave-btn');
    const finalOverlay = document.getElementById('final-message-overlay');

    let currentLightboxIndex = 0;
    let galleryImages = [];

    // ==============================
    //  GOLDEN PARTICLES (Password Screen)
    // ==============================
    function initParticles(canvas, options = {}) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const count = options.count || 80;
        const color = options.color || { r: 212, g: 164, b: 74 };
        let animId;

        function resize() {
            canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
            canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
        }

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2.5 + 0.5,
                speedX: (Math.random() - 0.5) * 0.4,
                speedY: (Math.random() - 0.5) * 0.4 - 0.15,
                opacity: Math.random() * 0.6 + 0.2,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.02 + 0.005,
            };
        }

        function init() {
            resize();
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(createParticle());
            }
        }

        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const p of particles) {
                p.pulse += p.pulseSpeed;
                const alpha = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse));
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
                ctx.fill();

                // Small glow
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha * 0.15})`;
                ctx.fill();

                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
            }
            animId = requestAnimationFrame(draw);
        }

        init();
        draw();

        window.addEventListener('resize', init);

        return {
            stop: () => {
                cancelAnimationFrame(animId);
                window.removeEventListener('resize', init);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        };
    }

    // --- Start Intro Particles ---
    let introParticles = initParticles(particlesCanvas);

    // ==============================
    //  FLOATING ROSE PETALS
    // ==============================
    function createPetal(container) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        const size = Math.random() * 12 + 8;
        const startX = Math.random() * 100;
        const duration = Math.random() * 6 + 6;
        const delay = Math.random() * 8;
        const rotation = Math.random() * 360;
        const drift = (Math.random() - 0.5) * 100;

        petal.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${startX}%;
            top: -20px;
            opacity: 0;
            transform: rotate(${rotation}deg);
            animation: petalFall ${duration}s ${delay}s ease-in-out infinite;
        `;

        // Inject petal fall keyframes if not done
        if (!document.getElementById('petal-keyframes')) {
            const style = document.createElement('style');
            style.id = 'petal-keyframes';
            style.textContent = `
                @keyframes petalFall {
                    0%   { opacity: 0; transform: translateY(0) translateX(0) rotate(0deg); }
                    10%  { opacity: 0.7; }
                    50%  { transform: translateY(50vh) translateX(${drift}px) rotate(${rotation + 180}deg); }
                    90%  { opacity: 0.5; }
                    100% { opacity: 0; transform: translateY(105vh) translateX(${drift * 1.5}px) rotate(${rotation + 360}deg); }
                }
            `;
            document.head.appendChild(style);
        }

        container.appendChild(petal);
        return petal;
    }

    function spawnPetals(containerId, count = 15) {
        const container = document.getElementById(containerId);
        if (!container) return;
        for (let i = 0; i < count; i++) {
            createPetal(container);
        }
    }

    // Spawn petals on password screen (subtle)
    spawnPetals('petals-lock', 8);

    // ==============================
    //  PASSWORD LOGIC
    // ==============================
    function checkPassword() {
        const entered = passwordInput.value.trim().toLowerCase();
        const correct = SECRET_PASSWORD.toLowerCase();

        if (entered === correct) {
            // Correct!
            errorMsg.classList.remove('show');
            heartLock.classList.add('glowing');

            setTimeout(() => {
                heartLock.classList.add('unlocked');
            }, 400);

            setTimeout(() => {
                triggerUnlockSequence();
            }, 1200);
        } else {
            // Wrong
            errorMsg.classList.add('show');
            lockContainer.classList.add('shake');
            passwordInput.style.borderColor = '#e8607a';

            setTimeout(() => {
                lockContainer.classList.remove('shake');
                passwordInput.style.borderColor = '';
            }, 600);

            setTimeout(() => {
                errorMsg.classList.remove('show');
            }, 3000);
        }
    }

    unlockBtn.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') checkPassword();
    });

    // ==============================
    //  UNLOCK SEQUENCE
    // ==============================
    function triggerUnlockSequence() {
        // Fade out password screen
        passwordScreen.classList.add('fade-out');

        setTimeout(() => {
            passwordScreen.classList.add('hidden');
            unlockOverlay.classList.remove('hidden');

            // Start burst particles
            startBurstParticles();

            // Spawn lots of petals
            spawnPetals('unlock-petals', 30);

            // Show welcome message
            setTimeout(() => {
                welcomeMsg.classList.add('visible');
            }, 500);

            // Show story message
            setTimeout(() => {
                storyMsg.classList.add('visible');
            }, 1800);

            // Show Cinematic Music Message
            setTimeout(() => {
                musicMsg.classList.remove('hidden');
                setTimeout(() => musicMsg.classList.add('visible'), 50);
                playMusicAtUnlock();
            }, 3000);

            // Transition to NAME REVEAL
            setTimeout(() => {
                unlockOverlay.style.transition = 'opacity 2s ease';
                unlockOverlay.style.opacity = '0';

                // Stop previous particles to save performance
                if (introParticles) introParticles.stop();

                setTimeout(() => {
                    unlockOverlay.classList.add('hidden');
                    triggerNameReveal();
                }, 2000);
            }, 7000);
        }, 800);
    }

    // ==============================
    //  CINEMATIC NAME REVEAL
    // ==============================
    function triggerNameReveal() {
        nameRevealOverlay.classList.remove('hidden');

        // Reveal letters one by one
        nameLetters.forEach((letter, idx) => {
            setTimeout(() => {
                letter.classList.add('visible');
            }, idx * 600);
        });

        // Reveal subtext
        setTimeout(() => {
            nameRevealSubtext.classList.add('visible');
        }, nameLetters.length * 600 + 800);

        // Transition to album
        setTimeout(() => {
            nameRevealOverlay.style.opacity = '0';
            setTimeout(() => {
                nameRevealOverlay.classList.add('hidden');
                albumPage.classList.remove('hidden');
                initAlbumPage();
            }, 2000);
        }, nameLetters.length * 600 + 5000);
    }

    // ==============================
    //  MUSIC PLAYBACK WITH FADE
    // ==============================
    function playMusicWithFade() {
        if (!loveSong) return;

        loveSong.volume = 0;
        loveSong.play().catch(err => console.log("Autoplay blocked:", err));

        musicToggle.classList.remove('hidden');
        musicToggle.classList.add('playing');

        // 2-second fade-in
        let vol = 0;
        const interval = setInterval(() => {
            if (vol < 0.4) {
                vol += 0.02;
                loveSong.volume = Math.min(vol, 0.4);
            } else {
                clearInterval(interval);
            }
        }, 100);
    }

    // ==============================
    //  BURST PARTICLES (Unlock)
    // ==============================
    function startBurstParticles() {
        const ctx = burstCanvas.getContext('2d');
        burstCanvas.width = window.innerWidth;
        burstCanvas.height = window.innerHeight;

        const particles = [];
        const cx = burstCanvas.width / 2;
        const cy = burstCanvas.height / 2;
        const colors = [
            { r: 212, g: 164, b: 74 },
            { r: 240, g: 214, b: 138 },
            { r: 201, g: 64, b: 96 },
            { r: 232, g: 96, b: 122 },
            { r: 255, g: 220, b: 150 }
        ];

        // Create burst particles
        for (let i = 0; i < 150; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 1;
            const c = colors[Math.floor(Math.random() * colors.length)];
            particles.push({
                x: cx,
                y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: Math.random() * 3 + 1,
                color: c,
                opacity: 1,
                decay: Math.random() * 0.008 + 0.003,
            });
        }

        // Ambient floating particles
        for (let i = 0; i < 60; i++) {
            const c = colors[Math.floor(Math.random() * colors.length)];
            particles.push({
                x: Math.random() * burstCanvas.width,
                y: Math.random() * burstCanvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5 - 0.2,
                size: Math.random() * 2 + 0.5,
                color: c,
                opacity: Math.random() * 0.5 + 0.2,
                decay: 0.001,
                ambient: true,
            });
        }

        function animate() {
            ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
            let alive = false;

            for (const p of particles) {
                if (p.opacity <= 0) continue;
                alive = true;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.opacity})`;
                ctx.fill();

                // Glow
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.opacity * 0.15})`;
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;
                if (!p.ambient) {
                    p.vx *= 0.99;
                    p.vy *= 0.99;
                }
                p.opacity -= p.decay;
            }

            if (alive) requestAnimationFrame(animate);
        }

        animate();
    }

    // ==============================
    //  NEW MUSIC SYSTEM ENGINE
    // ==============================
    function initMusicSystem() {
        if (!backgroundMusic || !loveSong || !bgMusicFab) return;

        // Set initial volumes
        backgroundMusic.volume = 0.4;
        loveSong.volume = 0.6;

        // FAB Control
        bgMusicFab.addEventListener('click', () => {
            if (backgroundMusic.paused) {
                backgroundMusic.play();
                bgMusicFab.classList.remove('paused');
                albumPage.classList.add('album-playing');
            } else {
                backgroundMusic.pause();
                bgMusicFab.classList.add('paused');
                albumPage.classList.remove('album-playing');
            }
        });

        // "I Love You" Button Logic
        if (loveMusicTrigger) {
            loveMusicTrigger.addEventListener('click', () => {
                if (isLoveSongActive) return; // Prevent stacking
                triggerLoveSongInteraction();
            });
        }

        // Cinematic Sync Observer
        backgroundMusic.addEventListener('timeupdate', syncCinematicEffects);
    }

    function triggerLoveSongInteraction() {
        isLoveSongActive = true;

        // 1. Pause Background
        const wasBgPlaying = !backgroundMusic.paused;
        backgroundMusic.pause();

        // 2. Play Love Song
        loveSong.currentTime = 0;
        loveSong.play();

        // 3. UI Feedback
        if (loveMusicTrigger) {
            loveMusicTrigger.classList.add('active-playing');
        }

        // 4. 10 Second Auto-Stop Rule
        if (musicTimer) clearTimeout(musicTimer);
        musicTimer = setTimeout(() => {
            loveSong.pause();
            loveSong.currentTime = 0;
            isLoveSongActive = false;

            if (loveMusicTrigger) {
                loveMusicTrigger.classList.remove('active-playing');
            }

            // Resume background if it was playing before
            if (wasBgPlaying) {
                backgroundMusic.play();
            }
        }, 10000);
    }

    // Cinematic Sync Logic
    function syncCinematicEffects() {
        if (backgroundMusic.paused) return;

        const time = backgroundMusic.currentTime;
        // Example chorus timestamps for "Janam Janam" (Approximation - can be adjusted)
        const isChorus = (time > 45 && time < 75) || (time > 130 && time < 160);

        if (isChorus) {
            document.body.classList.add('chorus-active');
            spawnGoldenParticles();
        } else {
            document.body.classList.remove('chorus-active');
        }

        // Apply base cinematic class to album
        if (!albumPage.classList.contains('album-playing')) {
            albumPage.classList.add('album-playing');
        }
    }

    function spawnGoldenParticles() {
        // Sync with sparkle system
        if (typeof createSparkle === 'function') {
            for (let i = 0; i < 3; i++) {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                createSparkle(x, y);
            }
        }
    }

    function playMusicAtUnlock() {
        if (!backgroundMusic) return;
        backgroundMusic.play().then(() => {
            albumPage.classList.add('album-playing');
            bgMusicFab.classList.remove('hidden');
        }).catch(err => console.log("Unlock play blocked:", err));
    }

    // ==============================
    //  ALBUM PAGE INIT
    // ==============================
    let albumInited = false;
    function initAlbumPage() {
        if (albumInited) return;
        albumInited = true;
        // Album background particles
        const albumParticlesCanvas = document.getElementById('album-particles');
        if (albumParticlesCanvas) {
            initParticles(albumParticlesCanvas, { count: 35, color: { r: 212, g: 164, b: 74 } });
        }

        // Album petals
        spawnPetals('album-petals', 10);

        // Gallery lightbox
        initGalleryLightbox();

        // Scroll animations
        initScrollReveal();

        // Mobile nav
        initMobileNav();

        // Initialize music system
        initMusicSystem();

        // Initialize final surprise button (Proposal)
        if (finalSurpriseBtn) {
            finalSurpriseBtn.addEventListener('click', triggerProposalScene);
        }

        // --- RESTORED FEATURES ---
        initMemoryStars();
        initReasons();
        initFutureDreams();
        initVoiceMessage();
        startFloatingNotes();
        initSecretDot();

        // NEW Surprise Features (Popups/Meter)
        initSparkleCursor();
        initHiddenNote();
        initLoveMeter();
        initPhotoTap();
        initFloatingWords();
        initFinalSurprise();

        // Heart Song Button — plays i-love-you.mp3 for 10 seconds
        const heartSongBtn = document.getElementById('heart-song-btn');
        if (heartSongBtn) {
            heartSongBtn.classList.remove('hidden');
            heartSongBtn.addEventListener('click', () => {
                if (isLoveSongActive) return;
                triggerLoveSongInteraction();
                heartSongBtn.classList.add('playing');
                setTimeout(() => heartSongBtn.classList.remove('playing'), 10000);
            });
        }

        // Parents Blessings Section
        initParentsSection();
    }

    // ==============================
    //  MEMORY STARS ENGINE
    // ==============================
    function initMemoryStars() {
        const canvas = document.getElementById('stars-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const stars = [];
        const starCount = 40;

        const memories = [
            { img: 'images/shubho-drishti.jpg', cap: 'The moment my heart stood still.' },
            { img: 'images/mala-badal.jpg', cap: 'Choosing you, over and over.' },
            { img: 'images/couple-portrait-1.jpg', cap: 'My favorite place is by your side.' },
            { img: 'images/sparkler-lift.jpg', cap: 'You light up my entire world.' },
            { img: 'images/temple-embrace.jpg', cap: 'Blessed to have you as my forever.' }
        ];

        function resize() {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }

        class Star {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.baseSize = this.size;
                this.pulse = Math.random() * Math.PI * 2;
                this.pulseSpeed = Math.random() * 0.05 + 0.02;
                this.memory = memories[Math.floor(Math.random() * memories.length)];
                this.color = { r: 212, g: 164, b: 74 };
            }

            draw() {
                this.pulse += this.pulseSpeed;
                const scale = Math.sin(this.pulse) * 0.5 + 1;
                const alpha = Math.sin(this.pulse) * 0.3 + 0.7;

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * scale, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${alpha})`;
                ctx.fill();

                // Glow
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * scale * 3, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${alpha * 0.2})`;
                ctx.fill();
            }

            isClicked(mx, my) {
                const dist = Math.hypot(this.x - mx, this.y - my);
                return dist < 15;
            }
        }

        function init() {
            resize();
            for (let i = 0; i < starCount; i++) stars.push(new Star());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            stars.forEach(s => s.draw());
            requestAnimationFrame(animate);
        }

        canvas.addEventListener('click', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mx = e.clientX - rect.left;
            const my = e.clientY - rect.top;

            stars.forEach(s => {
                if (s.isClicked(mx, my)) {
                    showStarMemory(s.memory);
                }
            });
        });

        window.addEventListener('resize', resize);
        init();
        animate();

        return {
            stop: () => {
                cancelAnimationFrame(animId);
                window.removeEventListener('resize', resize);
            }
        };
    }

    function showStarMemory(memory) {
        modalImgStar.src = memory.img;
        modalCaptionStar.textContent = memory.cap;
        starModal.classList.remove('hidden');
        setTimeout(() => starModal.classList.add('visible'), 50);
        document.body.style.overflow = 'hidden';
    }

    if (modalCloseStar) {
        modalCloseStar.addEventListener('click', () => {
            starModal.classList.remove('visible');
            setTimeout(() => starModal.classList.add('hidden'), 500);
            document.body.style.overflow = '';
        });
    }

    // ==============================
    //  THINGS I LOVE
    // ==============================
    function initReasons() {
        const container = document.getElementById('reasons-container');
        const reasons = [
            "Your smile that lights up my darkest days.",
            "The kindness you show to everyone around you.",
            "Your beautiful laughter that sounds like music.",
            "The way you care for our little world.",
            "The way you make my life complete just by being in it."
        ];

        reasons.forEach(text => {
            const card = document.createElement('div');
            card.className = 'reason-card reveal-reason';
            card.innerHTML = `<p>"${text}"</p>`;
            container.appendChild(card);
        });

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.reveal-reason').forEach(el => observer.observe(el));
    }

    // ==============================
    //  FUTURE DREAMS
    // ==============================
    function initFutureDreams() {
        const lines = document.querySelectorAll('.future-line');
        const end = document.querySelector('.future-end');

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                lines.forEach((line, idx) => {
                    setTimeout(() => line.classList.add('visible'), idx * 1000);
                });
                setTimeout(() => end.classList.add('visible'), lines.length * 1000 + 500);
            }
        }, { threshold: 0.5 });

        observer.observe(document.getElementById('future-content'));
    }

    // ==============================
    //  VOICE MESSAGE
    // ==============================
    function initVoiceMessage() {
        if (!voiceBtn) return;

        voiceBtn.classList.remove('hidden');

        let voiceAudio = new Audio('audio/voice-message.mp3'); // Fallback placeholder
        // Note: User can replace this with actual recording

        voiceBtn.addEventListener('click', () => {
            if (voiceAudio.paused) {
                voiceAudio.play().catch(() => {
                    alert("Sampurna, imagine Subhajit whispering: 'I love you more than words can say.' ❤️");
                });
                voiceBtn.style.background = 'var(--rose)';
            } else {
                voiceAudio.pause();
                voiceBtn.style.background = '';
            }
        });
    }

    // ==============================
    //  FLOATING LOVE NOTES
    // ==============================
    function startFloatingNotes() {
        const notes = [
            "You are my favorite place.",
            "My heart feels at home with you.",
            "You make life beautiful.",
            "You are my soulmate.",
            "Thinking of you... ❤️"
        ];

        setInterval(() => {
            const note = document.createElement('div');
            note.className = 'love-note';
            note.textContent = notes[Math.floor(Math.random() * notes.length)];

            note.style.left = Math.random() * 80 + 10 + '%';
            note.style.top = Math.random() * 80 + 10 + '%';
            note.style.animation = `floatNote 4s ease-in-out forwards`;

            document.body.appendChild(note);
            setTimeout(() => note.remove(), 4000);
        }, 8000);
    }

    // ==============================
    //  SECRET DOT ENGINE
    // ==============================
    function initSecretDot() {
        if (!secretDot || !secretOverlay) return;

        setTimeout(() => {
            secretDot.classList.remove('hidden');
        }, 3000);

        secretDot.addEventListener('click', () => {
            secretOverlay.classList.remove('hidden');
            setTimeout(() => secretOverlay.classList.add('visible'), 50);

            // Show the Love Music Trigger when secret is clicked
            if (loveMusicTrigger) {
                loveMusicTrigger.classList.remove('hidden');
            }

            setTimeout(() => {
                secretOverlay.classList.remove('visible');
                setTimeout(() => secretOverlay.classList.add('hidden'), 1000);
            }, 4000);
        });
    }

    function playSecretMusic() {
        /* Redundant function - replaced by initMusicSystem logic */
    }

    function resumeMainMusic() {
        /* Redundant function - replaced by initMusicSystem logic */
    }

    function spawnSecretHearts() {
        if (!secretOverlay.classList.contains('visible')) return;

        const heart = document.createElement('div');
        heart.className = 'secret-heart';
        heart.innerHTML = '💔';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-20px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';

        secretOverlay.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }

    // ==============================
    //  PROPOSAL SCENE
    // ==============================
    function triggerProposalScene() {
        // Darken screen and transition
        albumPage.style.transition = 'opacity 2s ease';
        albumPage.style.opacity = '0';

        setTimeout(() => {
            albumPage.classList.add('hidden');
            proposalScene.classList.remove('hidden');
            setTimeout(() => proposalScene.classList.add('visible'), 50);

            // Initialize proposal particles
            if (proposalParticlesCanvas) {
                initParticles(proposalParticlesCanvas, { count: 100, color: { r: 212, g: 164, b: 74 } });
            }

            // Staged Text Animations
            setTimeout(() => propText1.classList.add('visible'), 2000);
            setTimeout(() => propText2.classList.add('visible'), 4500);
            setTimeout(() => propText3.classList.add('visible'), 7000);

            // Ring Reveal
            setTimeout(() => {
                ringReveal.classList.add('visible');
            }, 9500);

            // Question and Buttons
            setTimeout(() => {
                proposalQuestion.classList.add('visible');
                setTimeout(() => proposalButtons.classList.add('visible'), 1000);
            }, 12000);

            // AUTO-CLOSE TIMER (5 seconds after ring reveal completion)
            // Ring reveal happens at 9.5s, let's wait 5s after the final question/buttons appear (12s + 1s = 13s)
            // Or as per user: "The ring and proposal message stay visible for 5 seconds."
            setTimeout(() => {
                closeProposalScene();
            }, 18000); // 13s (buttons appear) + 5s = 18s total

        }, 2000);
    }

    function closeProposalScene() {
        proposalScene.style.transition = 'opacity 2s ease';
        proposalScene.style.opacity = '0';

        setTimeout(() => {
            proposalScene.classList.remove('visible');
            proposalScene.classList.add('hidden');
            proposalScene.style.opacity = '1'; // Reset for next time

            albumPage.classList.remove('hidden');
            setTimeout(() => {
                albumPage.style.opacity = '1';
            }, 50);
        }, 2000);
    }

    // ==============================
    //  CELEBRATION EFFECTS
    // ==============================
    function triggerCelebration() {
        proposalButtons.style.opacity = '0';
        proposalButtons.style.pointerEvents = 'none';

        // Spawn lots of hearts and petals
        const container = document.getElementById('proposal-hearts');
        const count = 50;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.className = 'celebration-heart';
                heart.innerHTML = Math.random() > 0.5 ? '❤️' : '🌸';

                const startX = window.innerWidth / 2;
                const startY = window.innerHeight / 2;

                const tx = (Math.random() - 0.5) * window.innerWidth * 1.5;
                const ty = (Math.random() - 0.5) * window.innerHeight * 1.5;
                const s = Math.random() * 1.5 + 0.5;
                const r = Math.random() * 720 - 360;

                heart.style.left = `${startX}px`;
                heart.style.top = `${startY}px`;
                heart.style.setProperty('--tx', `${tx}px`);
                heart.style.setProperty('--ty', `${ty}px`);
                heart.style.setProperty('--s', s);
                heart.style.setProperty('--r', `${r}deg`);

                container.appendChild(heart);

                setTimeout(() => heart.remove(), 4000);
            }, i * 50);
        }

        // Show Final Dedication
        setTimeout(() => {
            finalDedication.innerHTML = `
                <div class="final-couple-names">Sampurna ❤️ Subhajit</div>
                <p class="final-quote">"Every love story is beautiful,<br>but ours is my favorite."</p>
                <div class="final-signature-small">With all my love, Subhajit</div>
            `;
            finalDedication.classList.add('visible');
        }, 2000);
    }

    if (yesBtn) yesBtn.addEventListener('click', triggerCelebration);
    if (alwaysBtn) alwaysBtn.addEventListener('click', triggerCelebration);

    // ==============================
    //  GALLERY LIGHTBOX
    // ==============================
    function initGalleryLightbox() {
        const items = document.querySelectorAll('.gallery-item');
        galleryImages = Array.from(items).map(item => ({
            src: item.querySelector('img').src,
            caption: item.dataset.caption || '',
        }));

        items.forEach((item, index) => {
            item.addEventListener('click', () => openLightbox(index));
        });

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
        lightboxNext.addEventListener('click', () => navigateLightbox(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('hidden')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });
    }

    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightbox();
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }

    function navigateLightbox(dir) {
        currentLightboxIndex = (currentLightboxIndex + dir + galleryImages.length) % galleryImages.length;
        updateLightbox();
    }

    function updateLightbox() {
        const img = galleryImages[currentLightboxIndex];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.caption;
        lightboxCaption.textContent = img.caption;
    }

    // ==============================
    //  SCROLL REVEAL
    // ==============================
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.gallery-item, .tl-content, .letter-card, .section-header');
        reveals.forEach(el => el.classList.add('reveal'));

        const timelineItems = document.querySelectorAll('.timeline-item');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        reveals.forEach(el => observer.observe(el));
        timelineItems.forEach(el => observer.observe(el));
    }

    // ==============================
    //  MOBILE NAV
    // ==============================
    function initMobileNav() {
        if (!navToggle || !mobileNav) return;

        navToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.add('hidden');
            });
        });
    }

    // ==============================
    //  MUSIC (OPTIONAL)
    // ==============================
    // Uncomment and add your music file to enable
    /*
    function initMusic() {
        let playing = false;
        musicToggle.classList.remove('hidden');
    
        musicToggle.addEventListener('click', () => {
            if (playing) {
                bgMusic.pause();
                musicToggle.classList.remove('playing');
            } else {
                bgMusic.play();
                musicToggle.classList.add('playing');
            }
            playing = !playing;
        });
    
        // Auto-play on user interaction
        document.addEventListener('click', () => {
            if (!playing) {
                bgMusic.play().then(() => {
                    playing = true;
                    musicToggle.classList.add('playing');
                }).catch(() => {});
            }
        }, { once: true });
    }
    */

    // ==============================
    //  TOUCH SWIPE for Lightbox
    // ==============================
    let touchStartX = 0;
    let touchEndX = 0;

    if (lightbox) {
        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                navigateLightbox(diff > 0 ? 1 : -1);
            }
        }, { passive: true });
    }

    // ==============================
    //  SPARKLE CURSOR & CINEMATIC PARTICLES
    // ==============================
    let sparkles = [];
    function createSparkle(x, y) {
        if (!sparkleCanvas) return;
        for (let i = 0; i < 2; i++) {
            sparkles.push({
                x, y,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 2,
                speedY: (Math.random() - 0.5) * 2,
                opacity: 1,
                color: `hsl(${Math.random() * 30 + 40}, 100%, 70%)` // Golden
            });
        }
    }

    function initSparkleCursor() {
        if (!sparkleCanvas) return;
        const ctx = sparkleCanvas.getContext('2d');

        function resize() {
            sparkleCanvas.width = window.innerWidth;
            sparkleCanvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        /* createSparkle moved to outer scope */

        function animate() {
            ctx.clearRect(0, 0, sparkleCanvas.width, sparkleCanvas.height);
            for (let i = 0; i < sparkles.length; i++) {
                const s = sparkles[i];
                s.x += s.speedX;
                s.y += s.speedY;
                s.opacity -= 0.02;
                if (s.opacity <= 0) {
                    sparkles.splice(i, 1);
                    i--;
                    continue;
                }
                ctx.globalAlpha = s.opacity;
                ctx.fillStyle = s.color;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                ctx.fill();
            }
            requestAnimationFrame(animate);
        }
        animate();

        window.addEventListener('mousemove', (e) => createSparkle(e.clientX, e.clientY));
        window.addEventListener('touchmove', (e) => {
            const touch = e.touches[0];
            createSparkle(touch.clientX, touch.clientY);
        }, { passive: true });
    }

    // ==============================
    //  HIDDEN LOVE NOTE
    // ==============================
    function initHiddenNote() {
        if (!hiddenHeart || !loveNotePopup) return;
        hiddenHeart.addEventListener('click', () => {
            loveNotePopup.classList.remove('hidden');
            loveNotePopup.style.opacity = '1';
            setTimeout(() => {
                loveNotePopup.style.opacity = '0';
                setTimeout(() => loveNotePopup.classList.add('hidden'), 500);
            }, 5000);
        });
    }

    // ==============================
    //  LOVE METER
    // ==============================
    function initLoveMeter() {
        if (!loveMeterSection) return;
        const rows = loveMeterSection.querySelectorAll('.meter-row');
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                rows.forEach((row, i) => {
                    setTimeout(() => fillRow(row), i * 1000);
                });
                observer.unobserve(loveMeterSection);
            }
        }, { threshold: 0.5 });

        observer.observe(loveMeterSection);

        function fillRow(row) {
            const fill = row.querySelector('.meter-fill');
            const val = row.querySelector('.meter-val');
            const label = row.getAttribute('data-label');

            fill.style.width = '100%';

            let count = 0;
            const interval = setInterval(() => {
                count++;
                if (label === 'Love' && count >= 100) {
                    val.textContent = 'Infinite';
                    clearInterval(interval);
                    document.getElementById('meter-final-msg').classList.add('visible');
                    return;
                }
                val.textContent = count + '%';
                if (count >= 100) clearInterval(interval);
            }, 20);
        }
    }

    // ==============================
    //  PHOTO TAP MESSAGE
    // ==============================
    function initPhotoTap() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        const captions = [
            "This is one of my favorite memories with you.",
            "I remember this moment like it was yesterday.",
            "You looked so beautiful here.",
            "My favorite photo of us... so far.",
            "I'd relive this day a thousand times with you."
        ];

        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const existing = item.querySelector('.photo-caption-popup');
                if (existing) existing.remove();

                const popup = document.createElement('div');
                popup.className = 'photo-caption-popup';
                popup.textContent = captions[Math.floor(Math.random() * captions.length)];
                item.appendChild(popup);
                setTimeout(() => popup.remove(), 3000);
            });
        });
    }

    // ==============================
    //  FLOATING MEMORY WORDS
    // ==============================
    function initFloatingWords() {
        if (!floatingWordsContainer) return;
        const words = ["Smile", "Laughter", "Warmth", "Forever", "Love", "Trust", "Care", "Always"];
        setInterval(() => {
            if (document.hidden || albumPage.classList.contains('hidden')) return;
            const word = document.createElement('div');
            word.className = 'floating-word';
            word.textContent = words[Math.floor(Math.random() * words.length)];
            word.style.left = Math.random() * 80 + 10 + 'vw';
            word.style.top = Math.random() * 80 + 10 + 'vh';
            floatingWordsContainer.appendChild(word);
            setTimeout(() => word.remove(), 6000);
        }, 4000);
    }

    // ==============================
    //  FINAL SURPRISE BUTTON
    // ==============================
    function initFinalSurprise() {
        if (!beforeLeaveBtn || !finalOverlay) return;
        beforeLeaveBtn.addEventListener('click', () => {
            finalOverlay.classList.remove('hidden');
            finalOverlay.style.opacity = '1';

            setTimeout(() => {
                document.getElementById('final-msg-line-1').classList.add('visible');
                setTimeout(() => {
                    document.getElementById('final-msg-line-2').classList.add('visible');

                    // Fade back after 6 seconds
                    setTimeout(() => {
                        finalOverlay.style.opacity = '0';
                        setTimeout(() => {
                            finalOverlay.classList.add('hidden');
                            document.getElementById('final-msg-line-1').classList.remove('visible');
                            document.getElementById('final-msg-line-2').classList.remove('visible');
                        }, 1000);
                    }, 6000);
                }, 2500);
            }, 1000);
        });
    }

    // Focus password input on load
    setTimeout(() => {
        if (passwordInput) passwordInput.focus();
    }, 1500);

    // Fade out preloader — robust dismiss on load or after fallback timeout
    function dismissPreloader() {
        const preloader = document.getElementById('preloader');
        if (!preloader || preloader.style.display === 'none') return;
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 800);
    }

    // Try on window.load
    window.addEventListener('load', () => setTimeout(dismissPreloader, 1200));

    // Absolute fallback: always hide after 2 seconds no matter what
    setTimeout(dismissPreloader, 2000);

})();

/* =====================================================
   PARENTS BLESSINGS — Main Init
   ===================================================== */
function initParentsSection() {
    initParentsSlider();
    initFamilyTree();
    initTreeParticles();
    initTreeCaptions();
}

/* ---- PHOTO SLIDER ---- */
function initParentsSlider() {
    const slider = document.getElementById('parents-slider');
    const dotsBox = document.getElementById('slider-dots');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    if (!slider) return;

    const slides = slider.querySelectorAll('.parents-slide');
    const total = slides.length;
    let current = 0;
    let autoTimer = null;

    // Build dots
    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goTo(i));
        dotsBox.appendChild(dot);
    });

    function updateDots() {
        dotsBox.querySelectorAll('.slider-dot').forEach((d, i) =>
            d.classList.toggle('active', i === current));
    }

    function goTo(idx) {
        current = (idx + total) % total;
        slider.style.transform = `translateX(-${current * 100}%)`;
        updateDots();
    }

    function startAuto() {
        autoTimer = setInterval(() => goTo(current + 1), 4000);
    }
    function stopAuto() { clearInterval(autoTimer); }

    prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
    nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

    // Touch / swipe support
    let touchStartX = 0;
    slider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    slider.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) { stopAuto(); goTo(current + (diff > 0 ? 1 : -1)); startAuto(); }
    }, { passive: true });

    startAuto();
}

/* ---- FAMILY TREE ANIMATION ---- */
function initFamilyTree() {
    const wrapper = document.getElementById('family-tree-wrapper');
    if (!wrapper) return;

    const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        observer.unobserve(wrapper);
        growTree();
    }, { threshold: 0.3 });
    observer.observe(wrapper);

    function growTree() {
        // Grow trunk
        const trunk = document.querySelector('.tree-trunk-path');
        if (trunk) setTimeout(() => trunk.classList.add('grow'), 200);

        // Grow branches with stagger
        const branches = document.querySelectorAll('.tree-branch-path');
        branches.forEach((b, i) =>
            setTimeout(() => b.classList.add('grow'), 600 + i * 220));

        // Bloom leaves
        const leaves = document.querySelectorAll('.tree-leaf');
        leaves.forEach((l, i) =>
            setTimeout(() => l.classList.add('bloom'), 1400 + i * 180));

        // Bloom photo nodes
        const nodes = document.querySelectorAll('.tree-node');
        nodes.forEach((n, i) =>
            setTimeout(() => n.classList.add('bloom'), 2000 + i * 240));
    }
}

/* ---- NODE CLICK INTERACTION ---- */
function treeNodeClick(el) {
    // Toggle clicked style
    document.querySelectorAll('.tree-node').forEach(n => n.classList.remove('clicked'));
    el.classList.add('clicked');

    // Show tooltip
    const tooltip = document.getElementById('node-caption-tooltip');
    if (tooltip) {
        tooltip.classList.remove('hidden');
        tooltip.classList.add('show');
        clearTimeout(tooltip._hideTimer);
        tooltip._hideTimer = setTimeout(() => {
            tooltip.classList.remove('show');
            setTimeout(() => tooltip.classList.add('hidden'), 500);
        }, 3000);
    }
}

/* ---- CAPTION CYCLING ---- */
function initTreeCaptions() {
    const captions = document.querySelectorAll('.tree-caption');
    if (!captions.length) return;
    let idx = 0;

    function showCaption(i) {
        captions.forEach(c => c.classList.remove('active'));
        captions[i].classList.add('active');
    }

    // Start cycling once the tree section enters view
    const wrapper = document.getElementById('family-tree-wrapper');
    const obs = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) return;
        obs.unobserve(wrapper);
        showCaption(0);
        setInterval(() => {
            idx = (idx + 1) % captions.length;
            showCaption(idx);
        }, 3500);
    }, { threshold: 0.2 });
    if (wrapper) obs.observe(wrapper);
}

/* ---- GOLDEN TREE PARTICLES ---- */
function initTreeParticles() {
    const canvas = document.getElementById('tree-particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = canvas.parentElement.clientWidth || 900;
        canvas.height = canvas.parentElement.clientHeight || 600;
    }
    resize();
    window.addEventListener('resize', resize);

    function spawn() {
        particles.push({
            x: Math.random() * canvas.width,
            y: canvas.height * (0.1 + Math.random() * 0.8),
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.4,
            speedY: -(Math.random() * 0.5 + 0.2),
            opacity: Math.random() * 0.5 + 0.2,
            decay: Math.random() * 0.005 + 0.002
        });
    }

    setInterval(spawn, 300);

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles = particles.filter(p => p.opacity > 0);
        for (const p of particles) {
            p.x += p.speedX;
            p.y += p.speedY;
            p.opacity -= p.decay;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212,164,74,${p.opacity})`;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* =====================================================
   SECRET ROMANTIC OVERLAY  (v3 — final fix)
   ===================================================== */
(function initSecretOverlay() {
    var trigger = document.getElementById('secret-trigger');
    var overlay = document.getElementById('romantic-overlay');
    var closeBtn = document.getElementById('romantic-close');
    var heart = document.getElementById('romantic-heart');
    var message = document.getElementById('romantic-message');
    var extra = document.getElementById('romantic-extra');
    var sig = document.getElementById('romantic-sig');
    var canvas = document.getElementById('romantic-particles');
    if (!trigger || !overlay) return;

    var autoCloseTimer = null;
    var particleRAF = null;
    var particles = [];

    /* ---- Particles ---- */
    function startParticles() {
        var ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        var spawnInterval = setInterval(function () {
            particles.push({
                x: Math.random() * canvas.width,
                y: canvas.height + 10,
                size: Math.random() * 2.5 + 0.5,
                speedY: -(Math.random() * 1.2 + 0.4),
                speedX: (Math.random() - 0.5) * 0.6,
                opacity: Math.random() * 0.6 + 0.2,
                decay: Math.random() * 0.004 + 0.002
            });
        }, 180);
        (function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles = particles.filter(function (p) { return p.opacity > 0; });
            for (var i = 0; i < particles.length; i++) {
                var p = particles[i];
                p.x += p.speedX; p.y += p.speedY; p.opacity -= p.decay;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(212,164,74,' + p.opacity + ')';
                ctx.fill();
            }
            particleRAF = requestAnimationFrame(draw);
        })();
        overlay._spawnInterval = spawnInterval;
    }

    function stopParticles() {
        clearInterval(overlay._spawnInterval);
        cancelAnimationFrame(particleRAF);
        particles = [];
    }

    /* ---- Open ---- */
    function openSecret() {
        overlay.style.display = 'flex';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 1.2s ease';
        // Double rAF to ensure display:flex is painted before opacity transition
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                overlay.style.opacity = '1';
            });
        });
        startParticles();

        setTimeout(function () { heart.classList.add('rshow'); }, 600);
        setTimeout(function () { message.classList.add('rshow'); }, 1400);
        setTimeout(function () { closeBtn.classList.add('rshow'); }, 1800);
        setTimeout(function () {
            extra.style.display = 'block';
            extra.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            requestAnimationFrame(function () { extra.classList.add('rshow'); });
        }, 3800);
        setTimeout(function () {
            sig.style.display = 'block';
            sig.style.transition = 'opacity 1s ease, transform 1s ease';
            requestAnimationFrame(function () { sig.classList.add('rshow'); });
        }, 5000);

        autoCloseTimer = setTimeout(closeSecret, 10000);
    }

    /* ---- Close ---- */
    function closeSecret() {
        clearTimeout(autoCloseTimer);
        overlay.style.opacity = '0';
        stopParticles();
        setTimeout(function () {
            overlay.style.display = 'none';
            heart.classList.remove('rshow');
            message.classList.remove('rshow');
            closeBtn.classList.remove('rshow');
            extra.classList.remove('rshow'); extra.style.display = 'none';
            sig.classList.remove('rshow'); sig.style.display = 'none';
        }, 1300);
    }

    trigger.addEventListener('click', openSecret);
    closeBtn.addEventListener('click', closeSecret);
})();

/* =====================================================
   MEMORY TIME CAPSULE  (tc-* unique prefix)
   ===================================================== */
(function initTimeCapsule() {
    var trigger    = document.getElementById('tc-trigger');
    var overlay    = document.getElementById('tc-overlay');
    var closeBtn   = document.getElementById('tc-close');
    var canvas     = document.getElementById('tc-canvas');
    var clock      = document.getElementById('tc-clock');
    var ringFill   = document.getElementById('tc-ring-fill');
    var msg1       = document.getElementById('tc-msg1');
    var slideshow  = document.getElementById('tc-slideshow');
    var slideImg   = document.getElementById('tc-slide-img');
    var slideDots  = document.getElementById('tc-slide-dots');
    var msg2       = document.getElementById('tc-msg2');
    var msg3       = document.getElementById('tc-msg3');
    if (!trigger || !overlay) return;

    /* --- Photo list --- */
    var photos = [
        'capsule pic/WhatsApp Image 2026-03-07 at 1.33.20 AM.jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.02 AM.jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.03 AM (1).jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.03 AM.jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.04 AM (1).jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.04 AM (2).jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.04 AM (3).jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.04 AM.jpeg',
        'capsule pic/WhatsApp Image 2026-03-07 at 1.35.06 AM.jpeg'
    ];

    var autoCloseTimer = null;
    var particleRAF    = null;
    var slideTimer     = null;
    var particles      = [];
    var currentSlide   = 0;
    var timers         = [];

    /* --- Helpers --- */
    function show(el) { el.style.display = 'flex'; requestAnimationFrame(function() { requestAnimationFrame(function() { el.style.opacity = '1'; }); }); }
    function showBlock(el) { el.style.display = 'block'; requestAnimationFrame(function() { requestAnimationFrame(function() { el.style.opacity = '1'; }); }); }
    function hideEl(el)  { el.style.opacity = '0'; setTimeout(function() { el.style.display = 'none'; }, 600); }
    function tc(fn, ms)  { var t = setTimeout(fn, ms); timers.push(t); return t; }

    /* --- Build dots --- */
    function buildDots() {
        slideDots.innerHTML = '';
        for (var i = 0; i < photos.length; i++) {
            var d = document.createElement('span');
            d.className = 'tc-dot' + (i === 0 ? ' tc-dot-active' : '');
            slideDots.appendChild(d);
        }
    }

    function updateDots(idx) {
        var dots = slideDots.querySelectorAll('.tc-dot');
        dots.forEach(function(d, i) { d.classList.toggle('tc-dot-active', i === idx); });
    }

    function goSlide(idx) {
        currentSlide = (idx + photos.length) % photos.length;
        slideImg.style.opacity = '0';
        setTimeout(function() {
            slideImg.src = photos[currentSlide];
            slideImg.style.opacity = '1';
            updateDots(currentSlide);
        }, 350);
    }

    /* --- Particles --- */
    function startParticles() {
        var ctx = canvas.getContext('2d');
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
        var si = setInterval(function() {
            particles.push({ x: Math.random() * canvas.width, y: canvas.height + 10,
                size: Math.random() * 2 + 0.5, speedY: -(Math.random() + 0.3),
                speedX: (Math.random() - 0.5) * 0.5, opacity: Math.random() * 0.5 + 0.2,
                decay: 0.003 + Math.random() * 0.004 });
        }, 200);
        (function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles = particles.filter(function(p) { return p.opacity > 0; });
            for (var i = 0; i < particles.length; i++) {
                var p = particles[i];
                p.x += p.speedX; p.y += p.speedY; p.opacity -= p.decay;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(212,164,74,' + p.opacity + ')'; ctx.fill();
            }
            particleRAF = requestAnimationFrame(draw);
        })();
        overlay._tcSpawn = si;
    }

    function stopParticles() {
        clearInterval(overlay._tcSpawn);
        cancelAnimationFrame(particleRAF);
        particles = [];
    }

    /* --- Open sequence --- */
    function openCapsule() {
        buildDots();
        slideImg.src = photos[0];

        /* Show overlay */
        overlay.style.display = 'flex';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 1.3s ease';
        requestAnimationFrame(function() { requestAnimationFrame(function() { overlay.style.opacity = '1'; }); });
        startParticles();

        /* Close button appears */
        tc(function() { closeBtn.classList.add('tc-show'); }, 800);

        /* 1. Clock appears */
        tc(function() { clock.classList.add('tc-show'); }, 800);
        tc(function() { ringFill.classList.add('tc-spin'); }, 1000);

        /* 2. First message */
        tc(function() {
            msg1.style.display = 'block';
            msg1.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            requestAnimationFrame(function() { requestAnimationFrame(function() { msg1.classList.add('tc-show'); }); });
        }, 2200);

        /* Fade out clock + msg1 before slideshow */
        tc(function() {
            clock.style.transition = 'opacity 0.8s ease'; clock.style.opacity = '0';
            msg1.style.transition  = 'opacity 0.8s ease'; msg1.style.opacity  = '0';
        }, 4000);

        /* 3. Slideshow */
        tc(function() {
            slideshow.style.display  = 'flex';
            slideshow.style.transition = 'opacity 1s ease';
            requestAnimationFrame(function() { requestAnimationFrame(function() { slideshow.style.opacity = '1'; }); });
            /* Auto-advance slides every 1.8s */
            slideTimer = setInterval(function() { goSlide(currentSlide + 1); }, 1800);
        }, 5000);

        /* Stop slideshow, fade it out */
        tc(function() {
            clearInterval(slideTimer);
            slideshow.style.transition = 'opacity 0.8s ease'; slideshow.style.opacity = '0';
        }, 13000);

        /* 4. Second message */
        tc(function() {
            msg2.style.display = 'block';
            msg2.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            requestAnimationFrame(function() { requestAnimationFrame(function() { msg2.classList.add('tc-show'); }); });
        }, 14200);

        /* 5. Names */
        tc(function() {
            msg3.style.display = 'block';
            msg3.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            requestAnimationFrame(function() { requestAnimationFrame(function() { msg3.classList.add('tc-show'); }); });
        }, 16500);

        /* Auto close after 20s total */
        autoCloseTimer = tc(closeCapsule, 20000);
    }

    /* --- Close --- */
    function closeCapsule() {
        timers.forEach(function(t) { clearTimeout(t); }); timers = [];
        clearInterval(slideTimer);
        clearTimeout(autoCloseTimer);

        overlay.style.opacity = '0';
        stopParticles();
        setTimeout(function() {
            overlay.style.display = 'none';
            /* Reset all */
            clock.classList.remove('tc-show'); clock.style.opacity = '1'; clock.style.transition = '';
            ringFill.classList.remove('tc-spin');
            closeBtn.classList.remove('tc-show');
            msg1.classList.remove('tc-show'); msg1.style.display = 'none'; msg1.style.opacity = '0'; msg1.style.transition = '';
            msg2.classList.remove('tc-show'); msg2.style.display = 'none'; msg2.style.opacity = '0';
            msg3.classList.remove('tc-show'); msg3.style.display = 'none'; msg3.style.opacity = '0';
            slideshow.style.display = 'none'; slideshow.style.opacity = '0';
            currentSlide = 0;
        }, 1400);
    }

    trigger.addEventListener('click', openCapsule);
    closeBtn.addEventListener('click', closeCapsule);
})();

document.addEventListener('DOMContentLoaded', () => {
    
    // --- ELEMENTS ---
    const bootScreen = document.getElementById('boot-screen');
    const appContainer = document.getElementById('app-container');
    const halfLeft = document.querySelector('.half-left');
    const halfRight = document.querySelector('.half-right');
    const centerDivider = document.querySelector('.center-divider');
    const heroText = document.querySelector('.hero-text-container');
    const audioUI = document.getElementById('audio-ui');
    const bgAudio = document.getElementById('bg-audio');
    const splitFaceContainer = document.querySelector('.split-face-container');
    const countdownEl = document.getElementById('countdown');

    // --- ENTRY SEQUENCE ---
    setTimeout(() => {
        // Hide Boot Screen
        bootScreen.style.opacity = '0';
        setTimeout(() => {
            bootScreen.style.display = 'none';
            appContainer.style.opacity = '1';

            // Trigger Entry Animations
            halfLeft.style.transition = 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease';
            halfRight.style.transition = 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.8s ease';
            
            setTimeout(() => {
                halfLeft.style.transform = 'translateX(0)';
                halfLeft.style.opacity = '1';
                halfRight.style.transform = 'translateX(0)';
                halfRight.style.opacity = '1';

                // Merge complete, show line and text
                setTimeout(() => {
                    centerDivider.style.transition = 'opacity 1s ease';
                    centerDivider.style.opacity = '1';
                    
                    heroText.style.transition = 'opacity 1.5s ease, transform 1.5s ease';
                    heroText.style.transform = 'translateX(-50%) translateY(-10px)';
                    heroText.style.opacity = '1';
                }, 1000);

            }, 100);
        }, 1000);
    }, 1500);

    // --- AUDIO CONTROL ---
    let isPlaying = false;
    const allAudioUIs = document.querySelectorAll('.audio-ui');
    
    allAudioUIs.forEach(ui => {
        ui.addEventListener('click', () => {
            if (!isPlaying) {
                bgAudio.volume = 0.4;
                bgAudio.play().then(() => {
                    isPlaying = true;
                    allAudioUIs.forEach(u => u.classList.add('playing'));
                }).catch(e => console.log("Audio playback failed: ", e));
            } else {
                bgAudio.pause();
                isPlaying = false;
                allAudioUIs.forEach(u => u.classList.remove('playing'));
            }
        });
    });

    // --- PARALLAX EFFECT ---
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        // Move the container to keep faces perfectly merged
        splitFaceContainer.style.transform = `translate(${x}px, ${y}px)`;
        
        // Slight inverted parallax for text
        heroText.style.transform = `translate(calc(-50% - ${x * 0.5}px), calc(-10px - ${y * 0.5}px))`;
    });

    // --- MICRO-INTERACTIONS (Random UI Flicker) ---
    const uiElements = document.querySelectorAll('.card-label, .v-num, .action-btn');
    setInterval(() => {
        const randomEl = uiElements[Math.floor(Math.random() * uiElements.length)];
        randomEl.classList.add('ui-flicker');
        setTimeout(() => randomEl.classList.remove('ui-flicker'), 100);
    }, 3000);

    // --- COUNTDOWN TIMER ---
    let timeLeft = 5 * 3600; // 5 hours in seconds
    setInterval(() => {
        timeLeft--;
        if (timeLeft < 0) timeLeft = 0;
        
        const h = Math.floor(timeLeft / 3600).toString().padStart(2, '0');
        const m = Math.floor((timeLeft % 3600) / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        
        countdownEl.innerText = `T-MINUS ${h}:${m}:${s}`;
    }, 1000);

    // --- SCROLL TO LILITH ---
    let currentState = 'hero';
    let isTransitioning = false;
    
    const heroUiGroup = document.getElementById('hero-ui-group');
    const lilithUiGroup = document.getElementById('lilith-ui-group');
    const lilithBgImg = document.querySelector('.lilith-bg-img');

    window.addEventListener('wheel', (e) => {
        if (isTransitioning) return;
        
        if (e.deltaY > 0 && currentState === 'hero') {
            transitionToLilith();
        } else if (e.deltaY < 0 && currentState === 'lilith') {
            transitionToHero();
        }
    });

    function transitionToLilith() {
        isTransitioning = true;
        currentState = 'lilith';

        // 1. Faces slide apart, revealing the lilith background natively
        halfLeft.style.transition = 'transform 1.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.5s ease';
        halfRight.style.transition = 'transform 1.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.5s ease';
        halfLeft.style.transform = 'translateX(-50vw)';
        halfRight.style.transform = 'translateX(50vw)';
        
        // 2. Hide Hero UI and Divider
        centerDivider.style.opacity = '0';
        heroText.style.opacity = '0';
        heroUiGroup.style.opacity = '0';
        heroUiGroup.style.pointerEvents = 'none';

        // 3. Show Lilith UI Group after a short delay
        setTimeout(() => {
            lilithUiGroup.style.opacity = '1';
            lilithUiGroup.style.pointerEvents = 'auto';
            if (lilithBgImg) lilithBgImg.style.transform = 'scale(1)';
            
            setTimeout(() => { isTransitioning = false; }, 1000);
        }, 500); // Trigger earlier so the UI smoothly appears as doors open
    }

    function transitionToHero() {
        isTransitioning = true;
        currentState = 'hero';

        // 1. Hide Lilith UI
        lilithUiGroup.style.opacity = '0';
        lilithUiGroup.style.pointerEvents = 'none';
        if (lilithBgImg) lilithBgImg.style.transform = 'scale(1.1)';

        // 2. Show Hero UI after delay
        setTimeout(() => {
            heroUiGroup.style.opacity = '1';
            heroUiGroup.style.pointerEvents = 'auto';
            centerDivider.style.opacity = '1';
            heroText.style.opacity = '1';

            // 3. Faces come back together
            halfLeft.style.transform = 'translateX(0)';
            halfRight.style.transform = 'translateX(0)';
            
            setTimeout(() => { isTransitioning = false; }, 1500);
        }, 800);
    }

});

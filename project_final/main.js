// Main game initialization
class BuguBuguGame {
    constructor() {
        this.currentLanguage = 'english';
        this.soundEnabled = true;
        this.musicEnabled = true;
        this.pollinationCount = 0;
        this.currentInteraction = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupAudio();
        this.setupCharacters();
        this.updateUI();
    }

    setupEventListeners() {
        // Language selection
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setLanguage(e.target.dataset.lang);
            });
        });

        // Audio controls
        document.getElementById('toggleSound').addEventListener('click', () => {
            this.toggleSound();
        });

        document.getElementById('toggleMusic').addEventListener('click', () => {
            this.toggleMusic();
        });

        // Action buttons
        document.getElementById('flyBtn').addEventListener('click', () => {
            this.flyAction();
        });

        document.getElementById('buzzBtn').addEventListener('click', () => {
            this.buzzAction();
        });

        document.getElementById('collectBtn').addEventListener('click', () => {
            this.collectAction();
        });

        // Close info panel
        document.getElementById('closeInfo').addEventListener('click', () => {
            this.hideInfoPanel();
        });

        // Character interactions
        document.querySelectorAll('.character').forEach(char => {
            char.addEventListener('click', (e) => {
                this.handleCharacterClick(e.target.closest('.character'));
            });
        });
    }

    setLanguage(lang) {
        this.currentLanguage = lang;
        
        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // Update all text content
        this.updateTextContent();
    }

    updateTextContent() {
        // Update UI text based on current language
        const translations = characterData.translations[this.currentLanguage];
        
        // Update mission tracker
        document.querySelector('.mission-tracker h3').textContent = translations.missionTitle;
        document.querySelector('.mission-tracker p').innerHTML = 
            `${translations.pollinateFlowers}: <span id="flowerCount">${this.pollinationCount}</span>/5`;
        
        // Update action buttons
        document.getElementById('flyBtn').textContent = translations.fly;
        document.getElementById('buzzBtn').textContent = translations.buzz;
        document.getElementById('collectBtn').textContent = translations.collectPollen;
    }

    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('toggleSound');
        btn.classList.toggle('active', this.soundEnabled);
        btn.innerHTML = this.soundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
        
        if (!this.soundEnabled) {
            AudioManager.stopAllSounds();
        }
    }

    toggleMusic() {
        this.musicEnabled = !this.musicEnabled;
        const btn = document.getElementById('toggleMusic');
        btn.classList.toggle('active', this.musicEnabled);
        btn.innerHTML = this.musicEnabled ? '<i class="fas fa-music"></i>' : '<i class="fas fa-music-slash"></i>';
        
        if (this.musicEnabled) {
            AudioManager.playBackgroundMusic();
        } else {
            AudioManager.stopBackgroundMusic();
        }
    }

    flyAction() {
        if (!this.soundEnabled) return;
        
        AudioManager.playSound('fly');
        const bugu = document.getElementById('bugu');
        bugu.style.animation = 'flyMove 2s ease-in-out';
        
        setTimeout(() => {
            bugu.style.animation = '';
        }, 2000);
        
        this.showSpeech('bugu', characterData.bugu.actions.fly[this.currentLanguage]);
    }

    buzzAction() {
        if (!this.soundEnabled) return;
        
        AudioManager.playSound('buzz');
        this.showSpeech('bugu', characterData.bugu.actions.buzz[this.currentLanguage]);
    }

    collectAction() {
        if (!this.soundEnabled) return;
        
        AudioManager.playSound('collect');
        this.showSpeech('bugu', characterData.bugu.actions.collect[this.currentLanguage]);
        
        // Find nearest flower and animate collection
        this.animatePollenCollection();
    }

    handleCharacterClick(character) {
        const animalType = character.dataset.animal;
        
        if (animalType === 'flower') {
            this.interactWithFlower(character);
        } else {
            this.interactWithAnimal(character, animalType);
        }
    }

    interactWithFlower(flower) {
        if (!this.soundEnabled) return;
        
        AudioManager.playSound('flower');
        this.pollinationCount++;
        this.updatePollinationProgress();
        
        // Animate pollen transfer
        flower.style.animation = 'pulse 1s ease-in-out';
        setTimeout(() => {
            flower.style.animation = '';
        }, 1000);
        
        this.showSpeech('bugu', characterData.flower.interaction[this.currentLanguage]);
        this.showCharacterInfo('flower');
    }

    interactWithAnimal(animal, animalType) {
        if (!this.soundEnabled) return;
        
        // Play animal sound
        AudioManager.playSound(animalType);
        
        // Show animal speech
        const animalData = characterData[animalType];
        this.showSpeech('animal', animalData.greeting[this.currentLanguage]);
        
        // Show Bugu's response after a delay
        setTimeout(() => {
            this.showSpeech('bugu', animalData.buguResponse[this.currentLanguage]);
        }, 2000);
        
        // Show character info
        this.showCharacterInfo(animalType);
    }

    showSpeech(speaker, text) {
        const speechBubble = document.getElementById(speaker === 'bugu' ? 'buguSpeech' : 'animalSpeech');
        const speechContent = speechBubble.querySelector('.speech-content');
        
        speechContent.textContent = text;
        speechBubble.classList.add('show');
        
        // Position speech bubble near the character
        this.positionSpeechBubble(speaker, speechBubble);
        
        // Hide after 4 seconds
        setTimeout(() => {
            speechBubble.classList.remove('show');
        }, 4000);
        
        // Speak the text
        if (this.soundEnabled) {
            AudioManager.speakText(text, this.currentLanguage);
        }
    }

    positionSpeechBubble(speaker, bubble) {
        const character = document.getElementById(speaker === 'bugu' ? 'bugu' : this.currentInteraction);
        const charRect = character.getBoundingClientRect();
        const sceneRect = document.getElementById('forestScene').getBoundingClientRect();
        
        if (speaker === 'bugu') {
            bubble.style.left = (charRect.left - sceneRect.left + 80) + 'px';
            bubble.style.top = (charRect.top - sceneRect.top - 60) + 'px';
        } else {
            bubble.style.left = (charRect.left - sceneRect.left - 180) + 'px';
            bubble.style.top = (charRect.top - sceneRect.top - 60) + 'px';
        }
    }

    showCharacterInfo(characterType) {
        const data = characterData[characterType];
        const panel = document.getElementById('infoPanel');
        
        document.getElementById('characterName').textContent = data.name[this.currentLanguage];
        document.getElementById('characterDescription').textContent = data.description[this.currentLanguage];
        
        const factsList = document.getElementById('characterFacts');
        factsList.innerHTML = '';
        data.facts[this.currentLanguage].forEach(fact => {
            const li = document.createElement('li');
            li.textContent = fact;
            factsList.appendChild(li);
        });
        
        panel.classList.add('show');
        this.currentInteraction = characterType;
    }

    hideInfoPanel() {
        document.getElementById('infoPanel').classList.remove('show');
        this.currentInteraction = null;
    }

    updatePollinationProgress() {
        const progress = (this.pollinationCount / 5) * 100;
        document.getElementById('pollinationProgress').style.width = progress + '%';
        document.getElementById('flowerCount').textContent = this.pollinationCount;
        
        if (this.pollinationCount >= 5) {
            this.completeMission();
        }
    }

    completeMission() {
        const congratsMessage = characterData.translations[this.currentLanguage].missionComplete;
        this.showSpeech('bugu', congratsMessage);
        
        // Celebration animation
        this.celebrate();
    }

    celebrate() {
        // Add celebration effects
        const scene = document.getElementById('forestScene');
        scene.style.animation = 'celebrate 2s ease-in-out';
        
        setTimeout(() => {
            scene.style.animation = '';
        }, 2000);
        
        // Play celebration sound
        AudioManager.playSound('celebration');
    }

    animatePollenCollection() {
        // Create pollen particles animation
        for (let i = 0; i < 5; i++) {
            this.createPollenParticle();
        }
    }

    createPollenParticle() {
        const pollen = document.createElement('div');
        pollen.className = 'pollen-particle';
        pollen.style.cssText = `
            position: absolute;
            width: 8px;
            height: 8px;
            background: var(--bugu-yellow);
            border-radius: 50%;
            pointer-events: none;
        `;
        
        const bugu = document.getElementById('bugu');
        const buguRect = bugu.getBoundingClientRect();
        const sceneRect = document.getElementById('forestScene').getBoundingClientRect();
        
        pollen.style.left = (buguRect.left - sceneRect.left + 40) + 'px';
        pollen.style.top = (buguRect.top - sceneRect.top + 40) + 'px';
        
        document.getElementById('forestScene').appendChild(pollen);
        
        // Animate particle
        const animation = pollen.animate([
            { transform: 'translate(0, 0)', opacity: 1 },
            { transform: 'translate(' + (Math.random() * 100 - 50) + 'px, -50px)', opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        });
        
        animation.onfinish = () => pollen.remove();
    }

    setupAudio() {
        AudioManager.init();
        if (this.musicEnabled) {
            AudioManager.playBackgroundMusic();
        }
    }

    setupCharacters() {
        // Initialize character positions and behaviors
        CharacterManager.init();
    }

    updateUI() {
        this.updateTextContent();
        this.updatePollinationProgress();
    }
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.buguGame = new BuguBuguGame();
});
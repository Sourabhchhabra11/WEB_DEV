// Audio management system
class AudioManager {
    static sounds = {};
    static backgroundMusic = null;
    static isInitialized = false;

    static init() {
        if (this.isInitialized) return;
        
        this.setupAudioContext();
        this.loadSounds();
        this.isInitialized = true;
    }

    static setupAudioContext() {
        // Create audio context for modern browsers
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
        }
    }

    static loadSounds() {
        // Preload essential sounds
        const soundFiles = {
            buzz: 'assets/audio/buzz.mp3',
            fly: 'assets/audio/fly.mp3',
            collect: 'assets/audio/collect.mp3',
            deer: 'assets/audio/deer-sound.mp3',
            rabbit: 'assets/audio/rabbit-sound.mp3',
            bird: 'assets/audio/bird-chirp.mp3',
            squirrel: 'assets/audio/squirrel-chatter.mp3',
            flower: 'assets/audio/flower.mp3',
            celebration: 'assets/audio/celebration.mp3'
        };

        // In a real implementation, you would load these files
        // For now, we'll use the Web Speech API for voice
        console.log('Audio files would be loaded here:', soundFiles);
    }

    static playSound(soundName) {
        if (!window.buguGame.soundEnabled) return;
        
        // For demo purposes, we'll use the Web Speech API
        // In a real implementation, you would play the actual sound files
        
        const soundMessages = {
            buzz: "Buzz buzz!",
            fly: "Whoosh!",
            collect: "Collecting pollen!",
            deer: "Deer sound!",
            rabbit: "Rabbit sound!",
            bird: "Chirp chirp!",
            squirrel: "Chatter chatter!",
            flower: "Flower blooming!",
            celebration: "Celebration time!"
        };

        if (soundMessages[soundName]) {
            this.speakText(soundMessages[soundName], 'english');
        }
    }

    static playBackgroundMusic() {
        if (!window.buguGame.musicEnabled) return;
        
        // In a real implementation, you would play background music
        console.log('Background music would play here');
    }

    static stopBackgroundMusic() {
        console.log('Background music would stop here');
    }

    static stopAllSounds() {
        // Stop any ongoing speech
        window.speechSynthesis.cancel();
        
        // In a real implementation, you would stop all playing sounds
        console.log('All sounds would stop here');
    }

    static speakText(text, lang = 'en-US') {
        if (!window.buguGame.soundEnabled) return;
        
        // Stop any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set language
        const languageMap = {
            english: 'en-US',
            hindi: 'hi-IN',
            spanish: 'es-ES',
            french: 'fr-FR',
            german: 'de-DE'
        };
        
        utterance.lang = languageMap[lang] || 'en-US';
        
        // Configure voice for child-friendly experience
        utterance.rate = 0.9;
        utterance.pitch = 1.2;
        utterance.volume = 0.8;
        
        // Find a suitable voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.lang === utterance.lang && 
            voice.name.toLowerCase().includes('female')
        ) || voices.find(voice => voice.lang === utterance.lang);
        
        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }
        
        window.speechSynthesis.speak(utterance);
    }

    static getAvailableVoices() {
        return new Promise((resolve) => {
            let voices = window.speechSynthesis.getVoices();
            if (voices.length) {
                resolve(voices);
            } else {
                window.speechSynthesis.onvoiceschanged = () => {
                    voices = window.speechSynthesis.getVoices();
                    resolve(voices);
                };
            }
        });
    }
}

// Initialize voices when available
AudioManager.getAvailableVoices().then(voices => {
    console.log('Available voices:', voices);
});
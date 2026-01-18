// Enhanced interaction system
class InteractionSystem {
    static init() {
        this.setupAdvancedInteractions();
        this.setupEnvironmentalEffects();
    }

    static setupAdvancedInteractions() {
        // Double-click interactions
        document.querySelectorAll('.character').forEach(char => {
            char.addEventListener('dblclick', (e) => {
                this.handleDoubleClick(e.target.closest('.character'));
            });
        });

        // Long press interactions
        this.setupLongPressInteractions();
    }

    static handleDoubleClick(character) {
        const animalType = character.dataset.animal;
        
        if (animalType && animalType !== 'flower') {
            this.specialInteraction(animalType);
        }
    }

    static specialInteraction(animalType) {
        const specialMessages = {
            deer: {
                english: "Let's race through the forest!",
                hindi: "चलो जंगल में दौड़ लगाते हैं!",
                spanish: "¡Corramos por el bosque!",
                french: "Faisons la course dans la forêt !",
                german: "Lass uns durch den Wald rennen!"
            },
            rabbit: {
                english: "Watch me hop around these bushes!",
                hindi: "मुझे इन झाड़ियों के आसपास कूदते हुए देखो!",
                spanish: "¡Mírame saltar alrededor de estos arbustos!",
                french: "Regarde-moi sauter autour de ces buissons !",
                german: "Schau mir zu, wie ich um diese Büsche hüpfe!"
            },
            bird: {
                english: "I'll sing you a special forest song!",
                hindi: "मैं तुम्हारे लिए एक विशेष जंगल का गाना गाऊंगा!",
                spanish: "¡Te cantaré una canción especial del bosque!",
                french: "Je vais te chanter une chanson spéciale de la forêt !",
                german: "Ich singe dir ein besonderes Waldlied!"
            },
            squirrel: {
                english: "Look how fast I can climb this tree!",
                hindi: "देखो मैं इस पेड़ पर कितनी तेजी से चढ़ सकता हूं!",
                spanish: "¡Mira qué rápido puedo trepar este árbol!",
                french: "Regarde comme je peux grimper vite à cet arbre !",
                german: "Schau, wie schnell ich diesen Baum erklimmen kann!"
            }
        };

        if (specialMessages[animalType]) {
            const message = specialMessages[animalType][window.buguGame.currentLanguage];
            window.buguGame.showSpeech('animal', message);
            
            // Play special animation
            this.playSpecialAnimation(animalType);
        }
    }

    static playSpecialAnimation(animalType) {
        const animal = document.getElementById(animalType);
        
        switch(animalType) {
            case 'deer':
                animal.style.animation = 'deerRun 2s ease-in-out';
                break;
            case 'rabbit':
                animal.style.animation = 'rabbitHop 1s ease-in-out 3';
                break;
            case 'bird':
                animal.style.animation = 'birdSing 3s ease-in-out';
                break;
            case 'squirrel':
                animal.style.animation = 'squirrelClimb 2s ease-in-out';
                break;
        }
        
        setTimeout(() => {
            animal.style.animation = '';
        }, 3000);
    }

    static setupLongPressInteractions() {
        let pressTimer;
        
        document.querySelectorAll('.character').forEach(char => {
            char.addEventListener('mousedown', (e) => {
                pressTimer = setTimeout(() => {
                    this.handleLongPress(e.target.closest('.character'));
                }, 1000);
            });
            
            char.addEventListener('mouseup', () => {
                clearTimeout(pressTimer);
            });
            
            char.addEventListener('mouseleave', () => {
                clearTimeout(pressTimer);
            });
        });
    }

    static handleLongPress(character) {
        const animalType = character.dataset.animal;
        
        if (animalType) {
            this.showFunFact(animalType);
        }
    }

    static showFunFact(animalType) {
        const data = characterData[animalType];
        const facts = data.facts[window.buguGame.currentLanguage];
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        
        window.buguGame.showSpeech('animal', randomFact);
    }

    static setupEnvironmentalEffects() {
        // Add weather effects
        this.addWeatherEffects();
        
        // Add day/night cycle
        this.setupDayNightCycle();
    }

    static addWeatherEffects() {
        const scene = document.getElementById('forestScene');
        
        // Random weather changes
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance
                this.changeWeather();
            }
        }, 30000);
    }

    static changeWeather() {
        const weatherTypes = ['sunny', 'cloudy', 'rainy'];
        const randomWeather = weatherTypes[Math.floor(Math.random() * weatherTypes.length)];
        
        const scene = document.getElementById('forestScene');
        scene.className = 'forest-scene ' + randomWeather;
        
        const weatherMessages = {
            sunny: {
                english: "What a beautiful sunny day in the forest!",
                hindi: "जंगल में कितना सुंदर धूप वाला दिन है!",
                spanish: "¡Qué hermoso día soleado en el bosque!",
                french: "Quelle belle journée ensoleillée dans la forêt !",
                german: "Was für ein schöner sonniger Tag im Wald!"
            },
            cloudy: {
                english: "The clouds are gathering, but it's still lovely!",
                hindi: "बादल इकट्ठा हो रहे हैं, लेकिन फिर भी यह सुंदर है!",
                spanish: "Las nubes se están juntando, ¡pero sigue siendo hermoso!",
                french: "Les nuages s'accumulent, mais c'est toujours magnifique !",
                german: "Die Wolken sammeln sich, aber es ist immer noch schön!"
            },
            rainy: {
                english: "A gentle rain is watering the forest!",
                hindi: "एक हल्की बारिश जंगल को पानी दे रही है!",
                spanish: "¡Una lluvia suave está regando el bosque!",
                french: "Une pluie douce arrose la forêt !",
                german: "Ein sanfter Regen bewässert den Wald!"
            }
        };
        
        window.buguGame.showSpeech('bugu', weatherMessages[randomWeather][window.buguGame.currentLanguage]);
    }

    static setupDayNightCycle() {
        let isDay = true;
        
        setInterval(() => {
            isDay = !isDay;
            this.toggleDayNight(isDay);
        }, 60000); // Change every minute for demo
    }

    static toggleDayNight(isDay) {
        const scene = document.getElementById('forestScene');
        
        if (isDay) {
            scene.style.background = 'linear-gradient(to bottom, var(--sky-blue), var(--forest-green))';
        } else {
            scene.style.background = 'linear-gradient(to bottom, #1a237e, #1b5e20)';
        }
        
        const timeMessage = isDay ? 
            "Good morning! The sun is rising!" : 
            "Good evening! The stars are coming out!";
        
        window.buguGame.showSpeech('bugu', timeMessage);
    }
}

// Additional CSS animations for interactions
const additionalStyles = `
@keyframes deerRun {
    0% { transform: translateX(0); }
    25% { transform: translateX(50px); }
    50% { transform: translateX(100px); }
    75% { transform: translateX(50px); }
    100% { transform: translateX(0); }
}

@keyframes rabbitHop {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(-20px); }
    60% { transform: translateY(-10px); }
}

@keyframes birdSing {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}

@keyframes squirrelClimb {
    0% { transform: translateY(0); }
    50% { transform: translateY(-30px); }
    100% { transform: translateY(0); }
}

@keyframes flyMove {
    0% { transform: translate(0, 0) rotate(0); }
    25% { transform: translate(50px, -20px) rotate(5deg); }
    50% { transform: translate(100px, 0) rotate(0); }
    75% { transform: translate(50px, 20px) rotate(-5deg); }
    100% { transform: translate(0, 0) rotate(0); }
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
}

@keyframes celebrate {
    0%, 100% { filter: brightness(1); }
    50% { filter: brightness(1.2) hue-rotate(45deg); }
}

/* Weather effects */
.forest-scene.rainy::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(transparent 90%, rgba(255,255,255,0.3) 100%);
    animation: rain 1s linear infinite;
    pointer-events: none;
}

@keyframes rain {
    0% { background-position: 0 0; }
    100% { background-position: 0 20px; }
}

.forest-scene.cloudy {
    filter: brightness(0.8);
}
`;

// Add additional styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
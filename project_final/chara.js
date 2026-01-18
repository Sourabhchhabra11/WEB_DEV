// Character data and behaviors
const characterData = {
    translations: {
        english: {
            missionTitle: "Bugu's Mission",
            pollinateFlowers: "Pollinate flowers",
            fly: "Fly",
            buzz: "Buzz",
            collectPollen: "Collect Pollen",
            missionComplete: "Congratulations! Mission complete! 🎉"
        },
        hindi: {
            missionTitle: "बुगू का मिशन",
            pollinateFlowers: "फूलों को परागित करें",
            fly: "उड़ें",
            buzz: "भिनभिनाहट",
            collectPollen: "पराग इकट्ठा करें",
            missionComplete: "बधाई हो! मिशन पूरा हो गया! 🎉"
        },
        spanish: {
            missionTitle: "La Misión de Bugu",
            pollinateFlowers: "Polinizar flores",
            fly: "Volar",
            buzz: "Zumbar",
            collectPollen: "Recolectar Polen",
            missionComplete: "¡Felicidades! ¡Misión cumplida! 🎉"
        },
        french: {
            missionTitle: "Mission de Bugu",
            pollinateFlowers: "Polliniser les fleurs",
            fly: "Voler",
            buzz: "Bourdonner",
            collectPollen: "Collecter du Pollen",
            missionComplete: "Félicitations ! Mission accomplie ! 🎉"
        },
        german: {
            missionTitle: "Bugus Mission",
            pollinateFlowers: "Blumen bestäuben",
            fly: "Fliegen",
            buzz: "Summen",
            collectPollen: "Pollen sammeln",
            missionComplete: "Herzlichen Glückwunsch! Mission erfüllt! 🎉"
        }
    },

    bugu: {
        name: {
            english: "Bugu the Bee",
            hindi: "बुगू मधुमक्खी",
            spanish: "Bugu la Abeja",
            french: "Bugu l'Abeille",
            german: "Bugu die Biene"
        },
        description: {
            english: "Bugu is a friendly bee who loves to explore the forest and help pollinate flowers. He's always buzzing with excitement!",
            hindi: "बुगू एक दोस्ताना मधुमक्खी है जो जंगल का पता लगाना और फूलों को परागित करने में मदद करना पसंद करती है। वह हमेशा उत्साह से भरी रहती है!",
            spanish: "Bugu es una abeja amigable a la que le encanta explorar el bosque y ayudar a polinizar flores. ¡Siempre está zumbando de emoción!",
            french: "Bugu est une abeille amicale qui aime explorer la forêt et aider à polliniser les fleurs. Il bourdonne toujours d'excitation !",
            german: "Bugu ist eine freundliche Biene, die es liebt, den Wald zu erkunden und bei der Bestäubung von Blumen zu helfen. Er summt immer vor Aufregung!"
        },
        facts: {
            english: [
                "Bees can fly up to 15 miles per hour",
                "A bee visits 50-100 flowers during one collection trip",
                "Bees have 5 eyes",
                "Bees communicate through dance"
            ],
            hindi: [
                "मधुमक्खियाँ 15 मील प्रति घंटे की रफ्तार से उड़ सकती हैं",
                "एक मधुमक्खी एक संग्रह यात्रा के दौरान 50-100 फूलों पर जाती है",
                "मधुमक्खियों की 5 आँखें होती हैं",
                "मधुमक्खियाँ नृत्य के माध्यम से संवाद करती हैं"
            ],
            spanish: [
                "Las abejas pueden volar hasta 15 millas por hora",
                "Una abeja visita 50-100 flores durante un viaje de recolección",
                "Las abejas tienen 5 ojos",
                "Las abejas se comunican mediante la danza"
            ],
            french: [
                "Les abeilles peuvent voler jusqu'à 15 miles par heure",
                "Une abeille visite 50-100 fleurs lors d'un voyage de collecte",
                "Les abeilles ont 5 yeux",
                "Les abeilles communiquent par la danse"
            ],
            german: [
                "Bienen können bis zu 15 Meilen pro Stunde fliegen",
                "Eine Biene besucht 50-100 Blumen während einer Sammeltour",
                "Bienen haben 5 Augen",
                "Bienen kommunizieren durch Tanz"
            ]
        },
        actions: {
            fly: {
                english: "Wheee! Flying through the forest!",
                hindi: "वाह! जंगल के बीच उड़ रहा हूं!",
                spanish: "¡Wuuu! ¡Volando por el bosque!",
                french: "Wouhou ! Je vole dans la forêt !",
                german: "Juhu! Fliege durch den Wald!"
            },
            buzz: {
                english: "Buzz buzz! Hello everyone!",
                hindi: "भिनभिनाहट! सभी को नमस्ते!",
                spanish: "¡Zumbido zumbido! ¡Hola a todos!",
                french: "Buzz buzz ! Bonjour à tous !",
                german: "Summ summ! Hallo zusammen!"
            },
            collect: {
                english: "Collecting sweet pollen from flowers!",
                hindi: "फूलों से मीठा पराग एकत्र कर रहा हूं!",
                spanish: "¡Recolectando dulce polen de las flores!",
                french: "Je collecte du doux pollen des fleurs !",
                german: "Sammle süßen Pollen von den Blumen!"
            }
        }
    },

    deer: {
        name: {
            english: "Danny Deer",
            hindi: "डैनी हिरण",
            spanish: "Danny el Ciervo",
            french: "Danny le Cerf",
            german: "Danny der Hirsch"
        },
        description: {
            english: "Danny is a graceful deer who loves running through the forest. He helps keep the forest paths clear.",
            hindi: "डैनी एक सुंदर हिरण है जो जंगल में दौड़ना पसंद करता है। वह जंगल के रास्तों को साफ रखने में मदद करता है।",
            spanish: "Danny es un ciervo elegante al que le encanta correr por el bosque. Ayuda a mantener despejados los senderos del bosque.",
            french: "Danny est un cerf gracieux qui aime courir dans la forêt. Il aide à garder les sentiers de la forêt dégagés.",
            german: "Danny ist ein anmutiger Hirsch, der es liebt, durch den Wald zu rennen. Er hilft, die Waldwege frei zu halten."
        },
        greeting: {
            english: "Hello Bugu! The forest looks beautiful today with all these flowers!",
            hindi: "नमस्ते बुगू! ये सारे फूल आज जंगल को बहुत सुंदर बना रहे हैं!",
            spanish: "¡Hola Bugu! ¡El bosque se ve hermoso hoy con todas estas flores!",
            french: "Bonjour Bugu ! La forêt est magnifique aujourd'hui avec toutes ces fleurs !",
            german: "Hallo Bugu! Der Wald sieht heute mit all diesen Blumen wunderschön aus!"
        },
        buguResponse: {
            english: "Hi Danny! I'm helping these flowers grow by pollinating them!",
            hindi: "हाय डैनी! मैं इन फूलों को परागित करके उन्हें बढ़ने में मदद कर रहा हूं!",
            spanish: "¡Hola Danny! ¡Estoy ayudando a estas flores a crecer polinizándolas!",
            french: "Salut Danny ! J'aide ces fleurs à pousser en les pollinisant !",
            german: "Hallo Danny! Ich helfe diesen Blumen beim Wachsen, indem ich sie bestäube!"
        },
        facts: {
            english: [
                "Deer can run up to 35 miles per hour",
                "A deer's antlers fall off and regrow every year",
                "Deer have excellent hearing and smell",
                "Baby deer are called fawns"
            ],
            hindi: [
                "हिरण 35 मील प्रति घंटे की रफ्तार से दौड़ सकते हैं",
                "हिरण के सींग हर साल गिर जाते हैं और फिर से उग आते हैं",
                "हिरण की सुनने और सूंघने की क्षमता बहुत अच्छी होती है",
                "हिरण के बच्चों को फॉन कहा जाता है"
            ],
            spanish: [
                "Los ciervos pueden correr hasta 35 millas por hora",
                "Las astas de un ciervo se caen y vuelven a crecer cada año",
                "Los ciervos tienen un oído y olfato excelentes",
                "Los bebés ciervos se llaman cervatillos"
            ],
            french: [
                "Les cerfs peuvent courir jusqu'à 35 miles par heure",
                "Les bois d'un cerf tombent et repoussent chaque année",
                "Les cerfs ont une ouïe et un odorat excellents",
                "Les bébés cerfs s'appellent des faons"
            ],
            german: [
                "Hirsche können bis zu 35 Meilen pro Stunde laufen",
                "Das Geweih eines Hirsches fällt jedes Jahr ab und wächst nach",
                "Hirsche haben ein ausgezeichnetes Gehör und Geruchssinn",
                "Hirschbabys werden Kälber genannt"
            ]
        }
    },

    rabbit: {
        name: {
            english: "Ruby Rabbit",
            hindi: "रूबी खरगोश",
            spanish: "Ruby el Conejo",
            french: "Ruby le Lapin",
            german: "Ruby der Hase"
        },
        // ... similar structure for rabbit
    },

    bird: {
        name: {
            english: "Bobby Bird",
            hindi: "बॉबी चिड़िया",
            spanish: "Bobby el Pájaro",
            french: "Bobby l'Oiseau",
            german: "Bobby der Vogel"
        },
        // ... similar structure for bird
    },

    squirrel: {
        name: {
            english: "Sammy Squirrel",
            hindi: "सैमी गिलहरी",
            spanish: "Sammy la Ardilla",
            french: "Sammy l'Écureuil",
            german: "Sammy das Eichhörnchen"
        },
        // ... similar structure for squirrel
    },

    flower: {
        name: {
            english: "Forest Flower",
            hindi: "जंगल का फूल",
            spanish: "Flor del Bosque",
            french: "Fleur de la Forêt",
            german: "Waldblume"
        },
        description: {
            english: "Beautiful forest flowers need pollination to grow seeds and create new plants. Bees like Bugu are essential for this process!",
            hindi: "सुंदर जंगली फूलों को बीज उगाने और नए पौधे बनाने के लिए परागण की आवश्यकता होती है। बुगू जैसी मधुमक्खियाँ इस प्रक्रिया के लिए आवश्यक हैं!",
            spanish: "Las hermosas flores del bosque necesitan polinización para producir semillas y crear nuevas plantas. ¡Las abejas como Bugu son esenciales para este proceso!",
            french: "Les belles fleurs de la forêt ont besoin de pollinisation pour produire des graines et créer de nouvelles plantes. Les abeilles comme Bugu sont essentielles à ce processus !",
            german: "Schöne Waldblumen benötigen Bestäubung, um Samen zu produzieren und neue Pflanzen zu schaffen. Bienen wie Bugu sind für diesen Prozess unerlässlich!"
        },
        interaction: {
            english: "Thank you for the pollen Bugu! Now I can grow seeds!",
            hindi: "पराग के लिए धन्यवाद बुगू! अब मैं बीज उगा सकती हूं!",
            spanish: "¡Gracias por el polen Bugu! ¡Ahora puedo producir semillas!",
            french: "Merci pour le pollen Bugu ! Maintenant je peux produire des graines !",
            german: "Danke für den Pollen Bugu! Jetzt kann ich Samen produzieren!"
        },
        facts: {
            english: [
                "Flowers use bright colors to attract pollinators",
                "Some flowers can change color to signal they've been pollinated",
                "Flowers produce nectar to reward pollinators",
                "Bees see flowers differently than humans do"
            ],
            hindi: [
                "फूल चमकीले रंगों का उपयोग परागणकर्ताओं को आकर्षित करने के लिए करते हैं",
                "कुछ फूल यह संकेत देने के लिए रंग बदल सकते हैं कि उनका परागण हो चुका है",
                "फूल परागणकर्ताओं को पुरस्कृत करने के लिए अमृत उत्पन्न करते हैं",
                "मधुमक्खियाँ फूलों को मनुष्यों से अलग तरह से देखती हैं"
            ],
            spanish: [
                "Las flores usan colores brillantes para atraer polinizadores",
                "Algunas flores pueden cambiar de color para indicar que han sido polinizadas",
                "Las flores producen néctar para recompensar a los polinizadores",
                "Las abejas ven las flores de manera diferente a los humanos"
            ],
            french: [
                "Les fleurs utilisent des couleurs vives pour attirer les pollinisateurs",
                "Certaines fleurs peuvent changer de couleur pour signaler qu'elles ont été pollinisées",
                "Les fleurs produisent du nectar pour récompenser les pollinisateurs",
                "Les abeilles voient les fleurs différemment des humains"
            ],
            german: [
                "Blumen verwenden leuchtende Farben, um Bestäuber anzulocken",
                "Einige Blumen können ihre Farbe ändern, um anzuzeigen, dass sie bestäubt wurden",
                "Blumen produzieren Nektar, um Bestäuber zu belohnen",
                "Bienen sehen Blumen anders als Menschen"
            ]
        }
    }
};

// Character movement and behavior management
class CharacterManager {
    static init() {
        this.setupCharacterMovements();
        this.setupRandomBehaviors();
    }

    static setupCharacterMovements() {
        // Make Bugu draggable
        this.makeBuguDraggable();
        
        // Setup animal wandering behaviors
        this.setupAnimalWandering();
    }

    static makeBuguDraggable() {
        const bugu = document.getElementById('bugu');
        let isDragging = false;
        let offsetX, offsetY;

        bugu.addEventListener('mousedown', (e) => {
            isDragging = true;
            offsetX = e.clientX - bugu.getBoundingClientRect().left;
            offsetY = e.clientY - bugu.getBoundingClientRect().top;
            bugu.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const scene = document.getElementById('forestScene');
                const sceneRect = scene.getBoundingClientRect();
                
                const x = e.clientX - sceneRect.left - offsetX;
                const y = e.clientY - sceneRect.top - offsetY;
                
                // Keep Bugu within bounds
                if (x >= 0 && x <= sceneRect.width - 80 && y >= 0 && y <= sceneRect.height - 80) {
                    bugu.style.left = x + 'px';
                    bugu.style.top = y + 'px';
                }
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            bugu.style.cursor = 'pointer';
        });
    }

    static setupAnimalWandering() {
        // Make animals move around randomly
        const animals = ['deer', 'rabbit', 'bird', 'squirrel'];
        
        animals.forEach(animal => {
            this.startWandering(animal);
        });
    }

    static startWandering(animalId) {
        const animal = document.getElementById(animalId);
        const scene = document.getElementById('forestScene');
        
        setInterval(() => {
            if (Math.random() < 0.02) { // 2% chance to move each interval
                this.moveAnimal(animal, scene);
            }
        }, 1000);
    }

    static moveAnimal(animal, scene) {
        const sceneRect = scene.getBoundingClientRect();
        const animalRect = animal.getBoundingClientRect();
        
        const newX = Math.random() * (sceneRect.width - animalRect.width);
        const newY = Math.random() * (sceneRect.height - animalRect.height - 100) + 50;
        
        animal.style.transition = 'all 2s ease-in-out';
        animal.style.left = newX + 'px';
        animal.style.top = newY + 'px';
        
        setTimeout(() => {
            animal.style.transition = '';
        }, 2000);
    }

    static setupRandomBehaviors() {
        // Random animal sounds and movements
        setInterval(() => {
            if (Math.random() < 0.1) { // 10% chance
                this.randomAnimalBehavior();
            }
        }, 5000);
    }

    static randomAnimalBehavior() {
        const animals = ['deer', 'rabbit', 'bird', 'squirrel'];
        const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
        
        const behaviors = {
            deer: () => AudioManager.playSound('deer'),
            rabbit: () => AudioManager.playSound('rabbit'),
            bird: () => {
                AudioManager.playSound('bird');
                // Bird might fly around
                const bird = document.getElementById('bird');
                bird.style.animation = 'birdFly 3s ease-in-out';
                setTimeout(() => bird.style.animation = '', 3000);
            },
            squirrel: () => {
                AudioManager.playSound('squirrel');
                // Squirrel might jump
                const squirrel = document.getElementById('squirrel');
                squirrel.style.animation = 'squirrelJump 1s ease-in-out';
                setTimeout(() => squirrel.style.animation = '', 1000);
            }
        };
        
        if (behaviors[randomAnimal]) {
            behaviors[randomAnimal]();
        }
    }
}
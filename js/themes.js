// themes.js - Données des thèmes et niveaux (avec indices horizontaux ET verticaux)

const THEMES_DATA = {
    scolaire: {
        name: "Scolaire", icon: "📚",
        levels: {
            1: { name: "Facile", size: 6, solution: [
                ['C','A','H','I','E','R'],
                ['S','T','Y','L','O','S'],
                ['G','O','M','M','E','S'],
                ['R','E','G','L','E','S'],
                ['C','R','A','Y','O','N'],
                ['T','A','B','L','E','T']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Carnet pour écrire"}, {num:2, desc:"Instruments d'écriture"},
                    {num:3, desc:"Pour effacer les erreurs"}, {num:4, desc:"Pour tracer des lignes"},
                    {num:5, desc:"Pour dessiner en couleur"}, {num:6, desc:"Support pour écrire"}
                ],
                vertical: [
                    {num:1, desc:"Commence par C, finit par S (4 lettres)"}, {num:2, desc:"Se dit d'un stylo (6 lettres)"},
                    {num:3, desc:"Ce qu'on écrit dans un cahier (5 lettres)"}, {num:4, desc:"Outil pour mesurer (5 lettres)"},
                    {num:5, desc:"Petit dessin (5 lettres)"}, {num:6, desc:"Petit meuble pour écrire (6 lettres)"}
                ]
            } },
            2: { name: "Moyen", size: 7, solution: [
                ['B','I','B','L','I','O','T'],
                ['E','C','O','L','I','E','R'],
                ['C','A','R','T','A','B','L'],
                ['D','I','C','T','E','E','S'],
                ['P','O','U','V','O','I','R'],
                ['C','O','P','I','E','N','S'],
                ['R','E','C','R','E','A','T']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Petit objet décoratif"}, {num:2, desc:"Élève"},
                    {num:3, desc:"Sac d'école"}, {num:4, desc:"Exercice d'écriture"},
                    {num:5, desc:"Avoir la capacité"}, {num:6, desc:"Recopier"},
                    {num:7, desc:"Pause scolaire"}
                ],
                vertical: [
                    {num:1, desc:"Action de prendre des notes (5 lettres)"}, {num:2, desc:"Établissement scolaire (5 lettres)"},
                    {num:3, desc:"Élève studieux (5 lettres)"}, {num:4, desc:"Encre ou mine (5 lettres)"},
                    {num:5, desc:"Support pour écrire (6 lettres)"}, {num:6, desc:"Se dit d'un bon élève (6 lettres)"},
                    {num:7, desc:"Apprendre par coeur (7 lettres)"}
                ]
            } },
            3: { name: "Expert", size: 7, solution: [
                ['P','H','I','L','O','S','E'],
                ['H','Y','P','O','T','E','N'],
                ['Y','S','T','R','A','D','E'],
                ['S','I','L','L','O','G','E'],
                ['I','N','S','T','I','T','U'],
                ['Q','U','E','S','T','I','O'],
                ['E','X','C','E','L','L','E']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Aimer la sagesse"}, {num:2, desc:"Sous-entendu"},
                    {num:3, desc:"Plateforme"}, {num:4, desc:"Établissement"},
                    {num:5, desc:"Établissement scolaire"}, {num:6, desc:"Interrogation"},
                    {num:7, desc:"Réussir brillamment"}
                ],
                vertical: [
                    {num:1, desc:"Syllabe accentuée (6 lettres)"}, {num:2, desc:"Qui pose beaucoup de questions (7 lettres)"},
                    {num:3, desc:"Qui a du succès (7 lettres)"}, {num:4, desc:"Qui réfléchit (7 lettres)"},
                    {num:5, desc:"Grande intelligence (6 lettres)"}, {num:6, desc:"Qui cherche à comprendre (7 lettres)"},
                    {num:7, desc:"Excellence académique (6 lettres)"}
                ]
            } }
        }
    },
    animaux: {
        name: "Animaux", icon: "🐾",
        levels: {
            1: { size: 6, solution: [
                ['C','H','I','E','N','S'],
                ['C','H','A','T','S','S'],
                ['L','O','U','P','S','S'],
                ['R','E','N','A','R','S'],
                ['L','A','P','I','N','S'],
                ['S','O','U','R','I','S']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Animal domestique fidèle"}, {num:2, desc:"Félin domestique"},
                    {num:3, desc:"Carnivore qui hurle"}, {num:4, desc:"Animal rusé roux"},
                    {num:5, desc:"Aux longues oreilles"}, {num:6, desc:"Petit rongeur gris"}
                ],
                vertical: [
                    {num:1, desc:"Ami de l'homme (5 lettres)"}, {num:2, desc:"Félin roux (4 lettres)"},
                    {num:3, desc:"Animal de compagnie (4 lettres)"}, {num:4, desc:"Reptile rampant (7 lettres)"},
                    {num:5, desc:"Oiseau de nuit (6 lettres)"}, {num:6, desc:"Mammifère marin (7 lettres)"}
                ]
            } },
            2: { size: 7, solution: [
                ['E','L','E','P','H','A','N'],
                ['G','I','R','A','F','E','S'],
                ['R','H','I','N','O','C','S'],
                ['K','A','N','G','U','R','U'],
                ['D','A','U','P','H','I','N'],
                ['P','A','P','I','L','L','N'],
                ['C','A','M','E','L','E','T']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Trompe et grandes oreilles"}, {num:2, desc:"Long cou tacheté"},
                    {num:3, desc:"Cornes sur le nez"}, {num:4, desc:"Saute en Australie"},
                    {num:5, desc:"Mammifère marin intelligent"}, {num:6, desc:"Insecte aux ailes colorées"},
                    {num:7, desc:"Change de couleur"}
                ],
                vertical: [
                    {num:1, desc:"Animal d'Afrique (8 lettres)"}, {num:2, desc:"Félin rapide (6 lettres)"},
                    {num:3, desc:"Singe d'Asie (7 lettres)"}, {num:4, desc:"Oiseau de paradis (5 lettres)"},
                    {num:5, desc:"Poisson-globe (7 lettres)"}, {num:6, desc:"Reptile géant (9 lettres)"},
                    {num:7, desc:"Mammifère marin (7 lettres)"}
                ]
            } },
            3: { size: 7, solution: [
                ['O','R','N','I','T','H','O'],
                ['I','C','H','T','Y','O','S'],
                ['M','A','M','M','I','F','E'],
                ['R','E','P','T','I','L','E'],
                ['A','R','A','C','H','N','E'],
                ['C','R','U','S','T','A','S'],
                ['M','O','L','L','U','S','E']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Classe des oiseaux"}, {num:2, desc:"Classe des poissons"},
                    {num:3, desc:"Classe à poils"}, {num:4, desc:"Classe à écailles"},
                    {num:5, desc:"Araignées"}, {num:6, desc:"Crevettes, crabes"},
                    {num:7, desc:"Escargots"}
                ],
                vertical: [
                    {num:1, desc:"Vertébré à plumes (7 lettres)"}, {num:2, desc:"Vertébré aquatique (8 lettres)"},
                    {num:3, desc:"Animal à sang chaud (9 lettres)"}, {num:4, desc:"Animal à sang froid (8 lettres)"},
                    {num:5, desc:"8 pattes (8 lettres)"}, {num:6, desc:"Carapace (9 lettres)"},
                    {num:7, desc:"Coquille (8 lettres)"}
                ]
            } }
        }
    },
    fruits: {
        name: "Fruits", icon: "🍎",
        levels: {
            1: { size: 6, solution: [
                ['P','O','M','M','E','S'],
                ['B','A','N','A','N','S'],
                ['O','R','A','N','G','S'],
                ['F','R','A','I','S','E'],
                ['C','E','R','I','S','E'],
                ['P','E','C','H','E','S']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Fruit rouge ou vert"}, {num:2, desc:"Fruit jaune en régime"},
                    {num:3, desc:"Agrume vitaminé"}, {num:4, desc:"Fruit rouge des bois"},
                    {num:5, desc:"Petit fruit rouge à noyau"}, {num:6, desc:"Fruit velouté d'été"}
                ],
                vertical: [
                    {num:1, desc:"Fruit exotique épineux (7 lettres)"}, {num:2, desc:"Fruit tropical vert/orange (7 lettres)"},
                    {num:3, desc:"Fruit exotique orange (6 lettres)"}, {num:4, desc:"Petit fruit vert poilu (5 lettres)"},
                    {num:5, desc:"Fruit d'automne (8 lettres)"}, {num:6, desc:"Fruit d'hiver (6 lettres)"}
                ]
            } },
            2: { size: 7, solution: [
                ['A','N','A','N','A','S','S'],
                ['M','A','N','G','U','E','S'],
                ['P','A','P','A','Y','E','S'],
                ['G','R','E','N','A','D','E'],
                ['K','I','W','I','S','S','S'],
                ['C','O','C','O','T','I','R'],
                ['M','Y','R','T','I','L','E']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Fruit exotique épineux"}, {num:2, desc:"Fruit tropical vert/orange"},
                    {num:3, desc:"Fruit exotique orange"}, {num:4, desc:"Grenade fruit"},
                    {num:5, desc:"Petit fruit vert poilu"}, {num:6, desc:"Noix de coco"},
                    {num:7, desc:"Petit fruit bleu"}
                ],
                vertical: [
                    {num:1, desc:"Agrume acide (6 lettres)"}, {num:2, desc:"Fruit à coque (6 lettres)"},
                    {num:3, desc:"Fruit des bois (7 lettres)"}, {num:4, desc:"Fruit exotique jaune (7 lettres)"},
                    {num:5, desc:"Fruit à pépins (5 lettres)"}, {num:6, desc:"Fruit rouge vif (6 lettres)"},
                    {num:7, desc:"Fruit asiatique (6 lettres)"}
                ]
            } },
            3: { size: 7, solution: [
                ['C','A','R','A','M','B','E'],
                ['L','I','C','H','E','E','S'],
                ['P','A','S','S','I','O','N'],
                ['D','U','R','I','A','N','S'],
                ['L','O','N','G','A','N','E'],
                ['J','A','C','Q','U','E','S'],
                ['B','I','B','A','S','S','E']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Étoile des fruits"}, {num:2, desc:"Petit fruit exotique rose"},
                    {num:3, desc:"Fruit de la passion"}, {num:4, desc:"Roi des fruits d'Asie"},
                    {num:5, desc:"Fruit aux yeux de dragon"}, {num:6, desc:"Jacques fruit"},
                    {num:7, desc:"Fruit asiatique rouge"}
                ],
                vertical: [
                    {num:1, desc:"Fruit exotique d'Asie (8 lettres)"}, {num:2, desc:"Fruit tropical (8 lettres)"},
                    {num:3, desc:"Fruit des Antilles (7 lettres)"}, {num:4, desc:"Fruit d'Amérique (9 lettres)"},
                    {num:5, desc:"Fruit d'Afrique (8 lettres)"}, {num:6, desc:"Fruit d'Océanie (9 lettres)"},
                    {num:7, desc:"Fruit d'Europe (7 lettres)"}
                ]
            } }
        }
    },
    sports: {
        name: "Sports", icon: "⚽",
        levels: {
            1: { size: 6, solution: [
                ['F','O','O','T','S','S'],
                ['N','A','G','E','S','S'],
                ['T','E','N','N','I','S'],
                ['R','U','G','B','Y','S'],
                ['J','U','D','O','S','S'],
                ['B','O','X','E','S','S']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Sport avec ballon rond"}, {num:2, desc:"Sport aquatique"},
                    {num:3, desc:"Sport avec raquette"}, {num:4, desc:"Sport avec ballon ovale"},
                    {num:5, desc:"Art martial japonais"}, {num:6, desc:"Sport de combat avec gants"}
                ],
                vertical: [
                    {num:1, desc:"Sport de précision (4 lettres)"}, {num:2, desc:"Sport de glisse (6 lettres)"},
                    {num:3, desc:"Sport de combat (7 lettres)"}, {num:4, desc:"Sport collectif (7 lettres)"},
                    {num:5, desc:"Sport de raquette (5 lettres)"}, {num:6, desc:"Sport nautique (7 lettres)"}
                ]
            } },
            2: { size: 7, solution: [
                ['B','A','S','K','E','T','S'],
                ['V','O','L','L','E','Y','S'],
                ['H','A','N','D','B','A','L'],
                ['A','T','H','L','E','T','E'],
                ['C','Y','C','L','I','S','E'],
                ['E','S','C','R','I','M','E'],
                ['G','O','L','F','F','F','F']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Sport avec panier"}, {num:2, desc:"Sport avec filet"},
                    {num:3, desc:"Sport à 7 joueurs"}, {num:4, desc:"Sportif complet"},
                    {num:5, desc:"Sport sur deux roues"}, {num:6, desc:"Sport à l'épée"},
                    {num:7, desc:"Sport avec club"}
                ],
                vertical: [
                    {num:1, desc:"Sport de combat (5 lettres)"}, {num:2, desc:"Sport de force (9 lettres)"},
                    {num:3, desc:"Sport d'équipe (6 lettres)"}, {num:4, desc:"Sport individuel (8 lettres)"},
                    {num:5, desc:"Sport extrême (7 lettres)"}, {num:6, desc:"Sport de balle (7 lettres)"},
                    {num:7, desc:"Sport de raquette (6 lettres)"}
                ]
            } },
            3: { size: 7, solution: [
                ['T','R','I','A','T','H','L'],
                ['P','E','N','T','A','T','H'],
                ['D','E','C','A','T','H','L'],
                ['M','A','R','A','T','H','N'],
                ['B','I','A','T','H','L','N'],
                ['E','P','E','E','E','E','E'],
                ['F','L','E','U','R','E','T']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"3 sports enchaînés"}, {num:2, desc:"5 disciplines"},
                    {num:3, desc:"10 épreuves"}, {num:4, desc:"Course longue distance"},
                    {num:5, desc:"Tir + ski"}, {num:6, desc:"Arme d'escrime"},
                    {num:7, desc:"Fleuret arme"}
                ],
                vertical: [
                    {num:1, desc:"Épreuve combinée (8 lettres)"}, {num:2, desc:"Sport olympique (10 lettres)"},
                    {num:3, desc:"Discipline sportive (9 lettres)"}, {num:4, desc:"Compétition (10 lettres)"},
                    {num:5, desc:"Performance (8 lettres)"}, {num:6, desc:"Record (6 lettres)"},
                    {num:7, desc:"Champion (7 lettres)"}
                ]
            } }
        }
    },
    geographie: {
        name: "Géographie", icon: "🌍",
        levels: {
            1: { size: 6, solution: [
                ['E','U','R','O','P','E'],
                ['A','S','I','E','S','S'],
                ['A','F','R','I','Q','S'],
                ['A','M','E','R','I','E'],
                ['O','C','E','A','N','E'],
                ['M','O','N','D','E','S']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Continent européen"}, {num:2, desc:"Plus grand continent"},
                    {num:3, desc:"Continent des lions"}, {num:4, desc:"Nouveau monde"},
                    {num:5, desc:"Îles du Pacifique"}, {num:6, desc:"La Terre"}
                ],
                vertical: [
                    {num:1, desc:"Pays d'Europe (6 lettres)"}, {num:2, desc:"Capitale de la France (5 lettres)"},
                    {num:3, desc:"Fleuve d'Europe (5 lettres)"}, {num:4, desc:"Mer Méditerranée (5 lettres)"},
                    {num:5, desc:"Océan Atlantique (5 lettres)"}, {num:6, desc:"Chaîne de montagnes (5 lettres)"}
                ]
            } },
            2: { size: 7, solution: [
                ['F','R','A','N','C','E','S'],
                ['A','L','L','E','M','A','N'],
                ['I','T','A','L','I','E','S'],
                ['E','S','P','A','G','N','E'],
                ['P','O','R','T','U','G','L'],
                ['B','E','L','G','I','Q','E'],
                ['S','U','I','S','S','E','S']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Pays de la tour Eiffel"}, {num:2, desc:"Pays de la bière"},
                    {num:3, desc:"Pays de Rome"}, {num:4, desc:"Pays de Madrid"},
                    {num:5, desc:"Pays de Lisbonne"}, {num:6, desc:"Pays des frites"},
                    {num:7, desc:"Pays des banques"}
                ],
                vertical: [
                    {num:1, desc:"Pays d'Europe centrale (7 lettres)"}, {num:2, desc:"Pays scandinave (6 lettres)"},
                    {num:3, desc:"Pays des Carpates (8 lettres)"}, {num:4, desc:"Pays baltique (6 lettres)"},
                    {num:5, desc:"Pays des Balkans (7 lettres)"}, {num:6, desc:"Pays des Alpes (7 lettres)"},
                    {num:7, desc:"Pays du Benelux (6 lettres)"}
                ]
            } },
            3: { size: 7, solution: [
                ['A','M','A','Z','O','N','E'],
                ['H','I','M','A','L','A','Y'],
                ['M','I','S','S','I','S','P'],
                ['A','N','D','E','S','S','S'],
                ['S','A','H','A','R','A','S'],
                ['T','I','B','E','T','S','S'],
                ['S','I','B','E','R','I','E']
            ], clues: { 
                horizontal: [
                    {num:1, desc:"Fleuve d'Amérique du Sud"}, {num:2, desc:"Plus haute chaîne"},
                    {num:3, desc:"Fleuve américain"}, {num:4, desc:"Chaîne d'Amérique"},
                    {num:5, desc:"Plus grand désert"}, {num:6, desc:"Toit du monde"},
                    {num:7, desc:"Région froide russe"}
                ],
                vertical: [
                    {num:1, desc:"Plus long fleuve (7 lettres)"}, {num:2, desc:"Plus haut sommet (8 lettres)"},
                    {num:3, desc:"Plus grand lac (6 lettres)"}, {num:4, desc:"Plus grande île (7 lettres)"},
                    {num:5, desc:"Plus grand pays (6 lettres)"}, {num:6, desc:"Plus petit pays (6 lettres)"},
                    {num:7, desc:"Plus grande ville (7 lettres)"}
                ]
            } }
        }
    }
};
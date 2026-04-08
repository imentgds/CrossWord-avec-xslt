// themes.js - Définition des thèmes de mots croisés

const THEMES = {
    scolaire: {
        name: "Fournitures Scolaires",
        icon: "📚",
        description: "Mots liés à l'école, au cartable et aux fournitures scolaires",
        grid: {
            rows: 5,
            cols: 5,
            solution: [
                ['N','A','G','E','S'],
                ['C','A','H','I','E'],
                ['R','R','E','T','E'],
                ['C','L','A','S','S'],
                ['E','T','U','I','S']
            ]
        },
        clues: {
            horizontal: [
                { number: 1, word: "NAGES", description: "Action de nager (5 lettres)" },
                { number: 2, word: "CAHIE", description: "Désordre, fouillis (5 lettres)" },
                { number: 3, word: "RRETE", description: "Suite répétitive, redite (5 lettres)" },
                { number: 4, word: "CLASS", description: "Groupe d'élèves (5 lettres)" },
                { number: 5, word: "ETUIS", description: "Pochette à crayons (5 lettres)" }
            ],
            vertical: [
                { number: 1, description: "Première colonne - N-C-R-C-E (matériel de bureau)" },
                { number: 2, description: "Deuxième colonne - A-A-R-L-T (fournitures diverses)" },
                { number: 3, description: "Troisième colonne - G-H-E-A-U (accessoires scolaires)" },
                { number: 4, description: "Quatrième colonne - E-I-T-S (ustensiles de classe)" },
                { number: 5, description: "Cinquième colonne - S-E-E-S (équipement étudiant)" }
            ]
        },
        numberedCells: [
            { row: 0, col: 0, number: 1 },
            { row: 1, col: 0, number: 2 },
            { row: 2, col: 0, number: 3 },
            { row: 3, col: 0, number: 4 },
            { row: 4, col: 0, number: 5 }
        ]
    },
    
    animaux: {
        name: "Les Animaux",
        icon: "🐾",
        description: "Découvrez les noms d'animaux sauvages et domestiques",
        grid: {
            rows: 5,
            cols: 5,
            solution: [
                ['L','O','U','P','S'],
                ['E','L','E','P','H'],
                ['G','I','R','A','F'],
                ['T','I','G','R','E'],
                ['Z','E','B','R','E']
            ]
        },
        clues: {
            horizontal: [
                { number: 1, word: "LOUPS", description: "Carnivores qui hurlent à la lune (5 lettres)" },
                { number: 2, word: "ELEPH", description: "Le plus grand animal terrestre (5 lettres)" },
                { number: 3, word: "GIRAF", description: "Animal au long cou (5 lettres)" },
                { number: 4, word: "TIGRE", description: "Félin rayé d'Asie (5 lettres)" },
                { number: 5, word: "ZEBRE", description: "Équidé rayé noir et blanc (5 lettres)" }
            ],
            vertical: [
                { number: 1, description: "Colonne 1 - L-E-G-T-Z (animaux commençant par L,E,G,T,Z)" },
                { number: 2, description: "Colonne 2 - O-L-I-I-E (voyelles variées)" },
                { number: 3, description: "Colonne 3 - U-E-R-R-B (sons rares)" },
                { number: 4, description: "Colonne 4 - P-P-A-G-R (finales d'animaux)" },
                { number: 5, description: "Colonne 5 - S-H-F-E-E (lettres fréquentes)" }
            ]
        },
        numberedCells: [
            { row: 0, col: 0, number: 1 },
            { row: 1, col: 0, number: 2 },
            { row: 2, col: 0, number: 3 },
            { row: 3, col: 0, number: 4 },
            { row: 4, col: 0, number: 5 }
        ]
    },
    
    fruits: {
        name: "Fruits & Légumes",
        icon: "🍎",
        description: "Saveurs et couleurs du potager et du verger",
        grid: {
            rows: 5,
            cols: 5,
            solution: [
                ['P','O','M','M','E'],
                ['C','A','R','O','T'],
                ['B','A','N','A','N'],
                ['F','R','A','I','S'],
                ['C','I','T','R','N']
            ]
        },
        clues: {
            horizontal: [
                { number: 1, word: "POMME", description: "Fruit rouge ou vert, star de la tarte (5 lettres)" },
                { number: 2, word: "CAROT", description: "Légume orange préféré des lapins (5 lettres)" },
                { number: 3, word: "BANAN", description: "Fruit jaune en forme de croissant (5 lettres)" },
                { number: 4, word: "FRAIS", description: "Petit fruit rouge du printemps (5 lettres)" },
                { number: 5, word: "CITRN", description: "Agrume acide et vitaminé (5 lettres)" }
            ],
            vertical: [
                { number: 1, description: "Colonne 1 - P-C-B-F-C (fruits et légumes)" },
                { number: 2, description: "Colonne 2 - O-A-A-R-I (voyelles principales)" },
                { number: 3, description: "Colonne 3 - M-R-N-A-T (consonnes variées)" },
                { number: 4, description: "Colonne 4 - M-O-A-I-R (finales en M,O,A,I,R)" },
                { number: 5, description: "Colonne 5 - E-T-N-S-N (lettres fréquentes)" }
            ]
        },
        numberedCells: [
            { row: 0, col: 0, number: 1 },
            { row: 1, col: 0, number: 2 },
            { row: 2, col: 0, number: 3 },
            { row: 3, col: 0, number: 4 },
            { row: 4, col: 0, number: 5 }
        ]
    },
    
    sports: {
        name: "Les Sports",
        icon: "⚽",
        description: "Disciplines sportives et athlètes",
        grid: {
            rows: 5,
            cols: 5,
            solution: [
                ['F','O','O','T','S'],
                ['N','A','G','E','R'],
                ['T','E','N','N','S'],
                ['R','U','G','B','Y'],
                ['J','U','D','O','N']
            ]
        },
        clues: {
            horizontal: [
                { number: 1, word: "FOOTS", description: "Sport roi avec un ballon rond (5 lettres)" },
                { number: 2, word: "NAGER", description: "Sport aquatique en piscine (5 lettres)" },
                { number: 3, word: "TENNS", description: "Sport avec raquette et balle jaune (5 lettres)" },
                { number: 4, word: "RUGBY", description: "Sport ovale aux contacts physiques (5 lettres)" },
                { number: 5, word: "JUDON", description: "Art martial japonais (5 lettres)" }
            ],
            vertical: [
                { number: 1, description: "Colonne 1 - F-N-T-R-J (sports dynamiques)" },
                { number: 2, description: "Colonne 2 - O-A-E-U-U (voyelles)" },
                { number: 3, description: "Colonne 3 - O-G-N-G-D (consonnes variées)" },
                { number: 4, description: "Colonne 4 - T-E-N-B-O (lettres sportives)" },
                { number: 5, description: "Colonne 5 - S-R-S-Y-N (finales diverses)" }
            ]
        },
        numberedCells: [
            { row: 0, col: 0, number: 1 },
            { row: 1, col: 0, number: 2 },
            { row: 2, col: 0, number: 3 },
            { row: 3, col: 0, number: 4 },
            { row: 4, col: 0, number: 5 }
        ]
    }
};

// Gestionnaire de thèmes
class ThemeManager {
    constructor() {
        this.currentTheme = 'scolaire';
        this.onThemeChange = null;
    }
    
    getTheme(themeId) {
        return THEMES[themeId];
    }
    
    getAllThemes() {
        return Object.keys(THEMES).map(key => ({
            id: key,
            ...THEMES[key]
        }));
    }
    
    setTheme(themeId) {
        if (THEMES[themeId]) {
            this.currentTheme = themeId;
            if (this.onThemeChange) {
                this.onThemeChange(THEMES[themeId]);
            }
            return true;
        }
        return false;
    }
    
    getCurrentTheme() {
        return THEMES[this.currentTheme];
    }
    
    bindThemeChange(callback) {
        this.onThemeChange = callback;
    }
}

// Créer une instance globale
const themeManager = new ThemeManager();
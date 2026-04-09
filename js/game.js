// game.js - État du jeu et gestion principale (sans cases noires)

let gameState = {
    score: 0, startTime: null, timerInterval: null,
    solvedCells: 0, totalCells: 0,
    currentTheme: 'scolaire',
    currentLevel: 1,
    unlockedLevels: { scolaire: 1, animaux: 1, fruits: 1, sports: 1, geographie: 1 },
    completedLevels: {}
};

let currentThemeData = null;
let currentGridData = null;
let userGrid = [];

// Sauvegarde
function saveProgress() {
    localStorage.setItem('crosswordProgress', JSON.stringify({
        unlockedLevels: gameState.unlockedLevels,
        completedLevels: gameState.completedLevels
    }));
}

function loadProgress() {
    const saved = localStorage.getItem('crosswordProgress');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            gameState.unlockedLevels = data.unlockedLevels || gameState.unlockedLevels;
            gameState.completedLevels = data.completedLevels || {};
        } catch(e) {}
    }
}

// Pas de cases noires - toujours false
function isBlackCell(row, col) {
    return false;
}

// Obtention des cellules numérotées (sans cases noires)
function getNumberedCells() {
    const cells = [];
    let counter = 1;
    for (let i = 0; i < currentGridData.size; i++) {
        for (let j = 0; j < currentGridData.size; j++) {
            let hasTopNeighbor = i > 0;
            let hasLeftNeighbor = j > 0;
            if (!hasTopNeighbor || !hasLeftNeighbor) {
                cells.push({ row: i, col: j, number: counter });
                counter++;
            }
        }
    }
    return cells;
}

// Vérification de la progression
function checkProgress() {
    let solved = 0;
    for (let i = 0; i < currentGridData.size; i++) {
        for (let j = 0; j < currentGridData.size; j++) {
            if (userGrid[i][j] === currentGridData.solution[i][j]) {
                solved++;
            }
        }
    }
    gameState.solvedCells = solved;
    const percent = (solved / gameState.totalCells) * 100;
    effects.updateProgress(percent);
    
    if (solved === gameState.totalCells && gameState.totalCells > 0) {
        handleVictory();
    }
}

// Gestion de la victoire
function handleVictory() {
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    effects.startConfetti();
    
    const currentLevel = gameState.currentLevel;
    const theme = gameState.currentTheme;
    if (currentLevel < 3) {
        if (gameState.unlockedLevels[theme] < currentLevel + 1) {
            gameState.unlockedLevels[theme] = currentLevel + 1;
            saveProgress();
            effects.showToast(`🎉 Niveau ${currentLevel + 1} débloqué ! 🎉`, "success");
        }
    }
    
    if (!gameState.completedLevels[theme]) gameState.completedLevels[theme] = [];
    if (!gameState.completedLevels[theme].includes(currentLevel)) {
        gameState.completedLevels[theme].push(currentLevel);
        saveProgress();
    }
    
    const bonus = 100 - (Math.floor((Date.now() - gameState.startTime) / 1000) / 10);
    gameState.score += Math.max(50, bonus);
    effects.updateScore(gameState.score);
    effects.showToast(`🏆 VICTOIRE ! +${Math.max(50, Math.floor(bonus))} points bonus ! 🏆`, "success");
    
    updateLevelUI();
}

// Timer
function startTimer() {
    gameState.startTime = Date.now();
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    gameState.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) timerDisplay.textContent = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
    }, 1000);
}

// Réinitialisation
function resetGame() {
    userGrid = Array(currentGridData.size).fill().map(() => Array(currentGridData.size).fill(''));
    gameState.solvedCells = 0;
    renderGrid();
    effects.showToast("🔄 Grille réinitialisée", "warning");
}

// Indice
function giveHint() {
    for (let i = 0; i < currentGridData.size; i++) {
        for (let j = 0; j < currentGridData.size; j++) {
            if (userGrid[i][j] !== currentGridData.solution[i][j]) {
                userGrid[i][j] = currentGridData.solution[i][j];
                const input = document.querySelector(`.cross-table tr:nth-child(${i+1}) td:nth-child(${j+1}) input`);
                if (input) input.value = currentGridData.solution[i][j];
                effects.showToast(`💡 Indice : case (${i+1},${j+1}) = ${currentGridData.solution[i][j]}`, "warning");
                gameState.score = Math.max(0, gameState.score - 5);
                effects.updateScore(gameState.score);
                checkProgress();
                return;
            }
        }
    }
    effects.showToast("✨ Grille déjà parfaite !", "success");
}

// Mise à jour UI des niveaux
function updateLevelUI() {
    const theme = gameState.currentTheme;
    const unlocked = gameState.unlockedLevels[theme] || 1;
    const completed = gameState.completedLevels[theme] || [];
    
    document.querySelectorAll('.level-btn').forEach((btn, idx) => {
        const level = parseInt(btn.dataset.level);
        if (level > unlocked) {
            btn.classList.add('locked');
            btn.disabled = true;
        } else {
            btn.classList.remove('locked');
            btn.disabled = false;
        }
        if (level === gameState.currentLevel) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    
    const stars = completed.length;
    const starDisplay = document.getElementById('starDisplay');
    if (starDisplay) starDisplay.innerHTML = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    
    const levelStatus = document.getElementById('levelStatus');
    if (levelStatus) levelStatus.textContent = unlocked >= 3 ? "Expert débloqué !" : `Niveau ${unlocked} débloqué`;
}
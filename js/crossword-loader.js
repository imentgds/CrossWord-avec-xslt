// crossword-loader.js - Chargement des grilles (sans cases noires)

function loadTheme(themeId, level) {
    const theme = THEMES_DATA[themeId];
    if (!theme) return;
    
    const levelData = theme.levels[level];
    if (!levelData) return;
    
    currentThemeData = theme;
    currentGridData = {
        size: levelData.size,
        solution: levelData.solution,
        clues: levelData.clues
    };
    
    gameState.currentTheme = themeId;
    gameState.currentLevel = level;
    
    // Toutes les cases sont jouables
    gameState.totalCells = currentGridData.size * currentGridData.size;
    
    // Réinitialiser userGrid
    userGrid = Array(currentGridData.size).fill().map(() => Array(currentGridData.size).fill(''));
    gameState.solvedCells = 0;
    gameState.score = 0;
    effects.updateScore(0);
    effects.updateProgress(0);
    
    // Timer
    if (gameState.timerInterval) clearInterval(gameState.timerInterval);
    startTimer();
    
    renderGrid();
    renderClues();
    updateLevelUI();
    
    effects.showToast(`✨ ${theme.name} - ${levelData.name} ✨`, "success");
}
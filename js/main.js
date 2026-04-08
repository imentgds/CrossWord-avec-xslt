// main.js - Logique principale du jeu avec gestion des thèmes

let gameState = {
    score: 0,
    startTime: null,
    timerInterval: null,
    hintsUsed: 0,
    totalCells: 25,
    solvedCells: 0,
    currentTheme: 'scolaire'
};

let currentThemeData = null;

// Initialisation du jeu
async function initGame() {
    console.log("🎮 Initialisation du jeu multi-thèmes...");
    
    // Configurer le sélecteur de thème
    setupThemeSelector();
    
    // Charger le thème par défaut
    loadTheme('scolaire');
}

function setupThemeSelector() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    const themeDescription = document.getElementById('themeDescription');
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const themeId = btn.getAttribute('data-theme');
            
            // Mettre à jour l'UI des boutons
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Charger le nouveau thème
            loadTheme(themeId);
            
            // Mettre à jour la description
            const theme = themeManager.getTheme(themeId);
            if (theme && themeDescription) {
                themeDescription.innerHTML = `<i class="fas ${getThemeIcon(themeId)}"></i> <span>${theme.description}</span>`;
            }
        });
    });
}

function getThemeIcon(themeId) {
    const icons = {
        scolaire: 'fa-graduation-cap',
        animaux: 'fa-paw',
        fruits: 'fa-apple-alt',
        sports: 'fa-futbol'
    };
    return icons[themeId] || 'fa-gamepad';
}

function loadTheme(themeId) {
    const theme = themeManager.getTheme(themeId);
    if (!theme) {
        console.error("Thème non trouvé:", themeId);
        return;
    }
    
    currentThemeData = theme;
    gameState.currentTheme = themeId;
    gameState.score = 0;
    gameState.solvedCells = 0;
    
    // Mettre à jour l'affichage du score
    effects.updateScore(0);
    effects.updateProgress(0);
    
    // Réinitialiser le timer
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    startTimer();
    
    // Réinitialiser le GameController
    const dimensions = { rows: theme.grid.rows, cols: theme.grid.cols };
    
    GameController.init(
        dimensions,
        (r,c) => theme.grid.solution[r][c],
        (row, col, letter) => {
            updateCellUI(row, col, letter);
            checkProgress();
        }
    );
    
    // Afficher les indices
    renderClues(theme);
    
    // Rendre la grille
    renderGrid(theme);
    
    // Reconfigurer les événements
    setupEventListeners();
    
    effects.showToast(`✨ Thème changé : ${theme.name} ${theme.icon}`, "success");
}

function renderGrid(theme) {
    const container = document.getElementById('grid-container');
    if (!container) {
        console.error("Container grid-container non trouvé");
        return;
    }
    
    const dimensions = { rows: theme.grid.rows, cols: theme.grid.cols };
    const table = document.createElement('table');
    table.className = 'cross-table';
    
    for (let i = 0; i < dimensions.rows; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < dimensions.cols; j++) {
            const td = document.createElement('td');
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = 1;
            input.className = 'letter-input';
            input.value = GameController.getLetter(i, j);
            input.setAttribute('data-row', i);
            input.setAttribute('data-col', j);
            
            input.addEventListener('focus', () => {
                document.querySelectorAll('.cross-table td').forEach(t => t.classList.remove('selected'));
                td.classList.add('selected');
            });
            
            input.addEventListener('input', (function(r,c) {
                return function(e) {
                    let val = e.target.value.toUpperCase();
                    if (val.length > 1) val = val.charAt(0);
                    if (/[A-Z]/.test(val) || val === '') {
                        const success = GameController.setLetter(r, c, val);
                        if (success && val) {
                            const isCorrect = val === theme.grid.solution[r][c];
                            if (isCorrect) {
                                effects.animateCell(td, 'correct');
                                updateScore(10);
                                effects.playSound('correct');
                            }
                        }
                    }
                    e.target.value = GameController.getLetter(r, c);
                    
                    // Auto-avancer
                    if (val && /[A-Z]/.test(val) && c < dimensions.cols - 1) {
                        const nextInput = e.target.parentElement.parentElement
                            .nextElementSibling?.querySelector('input');
                        if (nextInput) nextInput.focus();
                    }
                };
            })(i,j));
            
            input.addEventListener('keydown', (e) => {
                if (e.key === ' ') {
                    e.preventDefault();
                    GameController.setLetter(i, j, '');
                    input.value = '';
                    effects.playSound('wrong');
                }
            });
            
            td.appendChild(input);
            
            // Ajouter les numéros
            const cellInfo = theme.numberedCells.find(cell => cell.row === i && cell.col === j);
            if (cellInfo) {
                const spanNum = document.createElement('span');
                spanNum.className = 'cell-number';
                spanNum.innerText = cellInfo.number;
                td.appendChild(spanNum);
            }
            
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.innerHTML = '';
    container.appendChild(table);
    
    console.log("Grille rendue avec succès pour le thème:", theme.name);
}

function renderClues(theme) {
    const horizontalContainer = document.getElementById('horizontal-clues');
    const verticalContainer = document.getElementById('vertical-clues');
    
    if (horizontalContainer) {
        horizontalContainer.innerHTML = `
            <ul class="clue-list">
                ${theme.clues.horizontal.map(c => `
                    <li data-word="${c.number}">
                        <strong>${c.number}</strong>
                        <span>${c.description}</span>
                        ${c.word ? `<small style="color:#6366f1; margin-left:auto;">[${c.word}]</small>` : ''}
                    </li>
                `).join('')}
            </ul>
        `;
    }
    
    if (verticalContainer) {
        verticalContainer.innerHTML = `
            <ul class="clue-list">
                ${theme.clues.vertical.map(c => `
                    <li>
                        <strong>${c.number}</strong>
                        <span>${c.description}</span>
                    </li>
                `).join('')}
            </ul>
        `;
    }
}

function updateCellUI(row, col, letter) {
    const cell = document.querySelector(`.cross-table tr:nth-child(${row+1}) td:nth-child(${col+1})`);
    if (cell && letter && currentThemeData) {
        const expected = currentThemeData.grid.solution[row][col];
        if (letter === expected) {
            cell.style.background = 'linear-gradient(135deg, #d1fae5, #a7f3d0)';
        } else {
            cell.style.background = 'white';
        }
    }
}

function checkProgress() {
    if (!currentThemeData) return;
    
    const dimensions = { rows: currentThemeData.grid.rows, cols: currentThemeData.grid.cols };
    let solvedCount = 0;
    
    for (let i = 0; i < dimensions.rows; i++) {
        for (let j = 0; j < dimensions.cols; j++) {
            const userLetter = GameController.getLetter(i, j);
            const solution = currentThemeData.grid.solution[i][j];
            if (userLetter && userLetter === solution) {
                solvedCount++;
            }
        }
    }
    
    gameState.solvedCells = solvedCount;
    gameState.totalCells = dimensions.rows * dimensions.cols;
    
    const percentage = (solvedCount / gameState.totalCells) * 100;
    effects.updateProgress(percentage);
    
    if (solvedCount === gameState.totalCells && gameState.totalCells > 0) {
        handleVictory();
    }
}

function updateScore(points) {
    gameState.score += points;
    effects.updateScore(gameState.score);
}

function startTimer() {
    gameState.startTime = Date.now();
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    gameState.timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        const timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) {
            timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

function handleVictory() {
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    effects.startConfetti();
    effects.playSound('victory');
    
    const themeName = currentThemeData ? currentThemeData.name : "ce thème";
    effects.showToast(`🎉 VICTOIRE ! Thème "${themeName}" complété ! 🎉`, "success");
    
    // Bonus de temps
    const timeElapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const bonusPoints = Math.max(0, 300 - timeElapsed);
    updateScore(bonusPoints);
    
    effects.showToast(`✨ Bonus temps : +${bonusPoints} points ! Score total : ${gameState.score}`, "success");
}

function giveHint() {
    if (!currentThemeData) return;
    
    const dimensions = { rows: currentThemeData.grid.rows, cols: currentThemeData.grid.cols };
    gameState.hintsUsed++;
    
    // Trouver une case vide ou incorrecte
    for (let i = 0; i < dimensions.rows; i++) {
        for (let j = 0; j < dimensions.cols; j++) {
            const userLetter = GameController.getLetter(i, j);
            const solution = currentThemeData.grid.solution[i][j];
            if (!userLetter || userLetter !== solution) {
                GameController.setLetter(i, j, solution);
                const cell = document.querySelector(`.cross-table tr:nth-child(${i+1}) td:nth-child(${j+1})`);
                if (cell) effects.animateCell(cell, 'correct');
                effects.showToast(`💡 Indice : La case (${i+1},${j+1}) contient "${solution}"`, "warning");
                updateScore(-5);
                checkProgress();
                return;
            }
        }
    }
    effects.showToast("🎯 Bravo ! Plus besoin d'indices !", "success");
}

function setupEventListeners() {
    // Vérifier
    const checkBtn = document.getElementById('checkBtn');
    if (checkBtn) {
        // Supprimer l'ancien listener
        const newCheckBtn = checkBtn.cloneNode(true);
        checkBtn.parentNode.replaceChild(newCheckBtn, checkBtn);
        newCheckBtn.addEventListener('click', () => {
            if (!currentThemeData) return;
            let allCorrect = true;
            for (let i = 0; i < currentThemeData.grid.rows; i++) {
                for (let j = 0; j < currentThemeData.grid.cols; j++) {
                    const userLetter = GameController.getLetter(i, j);
                    const solution = currentThemeData.grid.solution[i][j];
                    if (userLetter !== solution) {
                        allCorrect = false;
                        break;
                    }
                }
            }
            if (allCorrect && gameState.solvedCells === gameState.totalCells) {
                handleVictory();
            } else if (allCorrect) {
                effects.showToast("✅ Parfait ! Continuez pour finir la grille !", "success");
            } else {
                effects.showToast("❌ Certaines lettres sont incorrectes. Vérifiez les indices !", "error");
            }
        });
    }
    
    // Reset
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        const newResetBtn = resetBtn.cloneNode(true);
        resetBtn.parentNode.replaceChild(newResetBtn, resetBtn);
        newResetBtn.addEventListener('click', () => {
            GameController.resetGrid();
            if (currentThemeData) renderGrid(currentThemeData);
            effects.showToast("🔄 Grille réinitialisée", "warning");
        });
    }
    
    // Nouvelle partie
    const newGameBtn = document.getElementById('newGameBtn');
    if (newGameBtn) {
        const newNewGameBtn = newGameBtn.cloneNode(true);
        newGameBtn.parentNode.replaceChild(newNewGameBtn, newGameBtn);
        newNewGameBtn.addEventListener('click', () => {
            GameController.resetGrid();
            gameState.score = 0;
            gameState.solvedCells = 0;
            effects.updateScore(0);
            effects.updateProgress(0);
            if (currentThemeData) renderGrid(currentThemeData);
            startTimer();
            effects.showToast("🎮 Nouvelle partie ! Bonne chance !", "success");
        });
    }
    
    // Indice
    const hintBtn = document.getElementById('hintBtn');
    if (hintBtn) {
        const newHintBtn = hintBtn.cloneNode(true);
        hintBtn.parentNode.replaceChild(newHintBtn, hintBtn);
        newHintBtn.addEventListener('click', () => {
            giveHint();
        });
    }
    
    // Onglets
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.removeEventListener('click', btn._listener);
        btn._listener = () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            const content = document.getElementById(`${tabId}-clues`);
            if (content) content.classList.add('active');
        };
        btn.addEventListener('click', btn._listener);
    });
}

// Démarrer le jeu quand le DOM est chargé
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM chargé, initialisation du jeu...");
    initGame();
});
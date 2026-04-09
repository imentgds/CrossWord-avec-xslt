// main.js - Logique principale avec tooltips et surbrillance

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
let currentTooltip = null;

// Initialisation du jeu
async function initGame() {
    console.log("🎮 Initialisation du jeu multi-thèmes avec tooltips...");
    
    setupThemeSelector();
    loadTheme('scolaire');
}

function setupThemeSelector() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    const themeDescription = document.getElementById('themeDescription');
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const themeId = btn.getAttribute('data-theme');
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadTheme(themeId);
            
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
    
    effects.updateScore(0);
    effects.updateProgress(0);
    
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    startTimer();
    
    const dimensions = { rows: theme.grid.rows, cols: theme.grid.cols };
    
    GameController.init(
        dimensions,
        (r,c) => theme.grid.solution[r][c],
        (row, col, letter) => {
            updateCellUI(row, col, letter);
            checkProgress();
        }
    );
    
    renderClues(theme);
    renderGrid(theme);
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
    
    // Créer une map des mots pour les tooltips
    const wordMap = buildWordMap(theme);
    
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
            
            // Événement de survol pour afficher la définition
            td.addEventListener('mouseenter', (function(r, c) {
                return function(e) {
                    showDefinitionTooltip(e, theme, r, c, wordMap);
                    highlightWordCells(theme, r, c);
                };
            })(i, j));
            
            td.addEventListener('mouseleave', () => {
                hideDefinitionTooltip();
                clearWordHighlight();
            });
            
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

// Construire une map des mots (horizontal et vertical)
function buildWordMap(theme) {
    const map = {};
    const dimensions = { rows: theme.grid.rows, cols: theme.grid.cols };
    
    // Mots horizontaux
    theme.clues.horizontal.forEach(clue => {
        const startRow = clue.number - 1;
        for (let col = 0; col < dimensions.cols; col++) {
            const key = `${startRow},${col}`;
            if (!map[key]) map[key] = {};
            map[key].horizontal = {
                number: clue.number,
                word: clue.word,
                description: clue.description,
                startCol: 0,
                endCol: dimensions.cols - 1
            };
        }
    });
    
    // Mots verticaux
    for (let col = 0; col < dimensions.cols; col++) {
        const clueNum = col + 1;
        const verticalClue = theme.clues.vertical.find(c => c.number === clueNum);
        if (verticalClue) {
            for (let row = 0; row < dimensions.rows; row++) {
                const key = `${row},${col}`;
                if (!map[key]) map[key] = {};
                map[key].vertical = {
                    number: clueNum,
                    description: verticalClue.description,
                    startRow: 0,
                    endRow: dimensions.rows - 1
                };
            }
        }
    }
    
    return map;
}

// Afficher le tooltip avec la définition
function showDefinitionTooltip(event, theme, row, col, wordMap) {
    const key = `${row},${col}`;
    const wordInfo = wordMap[key];
    
    if (!wordInfo) return;
    
    let definitionText = '';
    let direction = '';
    
    if (wordInfo.horizontal && wordInfo.vertical) {
        definitionText = `📖 H${wordInfo.horizontal.number}: ${wordInfo.horizontal.description}<br>⬇️ V${wordInfo.vertical.number}: ${wordInfo.vertical.description}`;
        direction = 'both';
    } else if (wordInfo.horizontal) {
        definitionText = `➡️ H${wordInfo.horizontal.number}: ${wordInfo.horizontal.description}`;
        direction = 'horizontal';
    } else if (wordInfo.vertical) {
        definitionText = `⬇️ V${wordInfo.vertical.number}: ${wordInfo.vertical.description}`;
        direction = 'vertical';
    }
    
    if (currentTooltip) {
        currentTooltip.remove();
    }
    
    currentTooltip = document.createElement('div');
    currentTooltip.className = 'definition-tooltip';
    currentTooltip.innerHTML = definitionText;
    document.body.appendChild(currentTooltip);
    
    const rect = event.target.getBoundingClientRect();
    const tooltipRect = currentTooltip.getBoundingClientRect();
    
    let left = rect.left + (rect.width / 2) - (tooltipRect.width / 2);
    let top = rect.top - tooltipRect.height - 10;
    
    if (top < 0) {
        top = rect.bottom + 10;
        currentTooltip.style.borderTop = `4px solid var(--primary)`;
        currentTooltip.style.borderLeft = 'none';
    }
    
    left = Math.max(10, Math.min(left, window.innerWidth - tooltipRect.width - 10));
    
    currentTooltip.style.left = left + 'px';
    currentTooltip.style.top = top + 'px';
}

// Surbrillance des mots horizontal et vertical
function highlightWordCells(theme, row, col) {
    clearWordHighlight();
    
    const dimensions = { rows: theme.grid.rows, cols: theme.grid.cols };
    
    // Surbrillance horizontale
    for (let c = 0; c < dimensions.cols; c++) {
        const cell = document.querySelector(`.cross-table tr:nth-child(${row+1}) td:nth-child(${c+1})`);
        if (cell) {
            cell.classList.add('word-highlight-horizontal');
        }
    }
    
    // Surbrillance verticale
    for (let r = 0; r < dimensions.rows; r++) {
        const cell = document.querySelector(`.cross-table tr:nth-child(${r+1}) td:nth-child(${col+1})`);
        if (cell) {
            cell.classList.add('word-highlight-vertical');
        }
    }
}

function clearWordHighlight() {
    document.querySelectorAll('.word-highlight-horizontal').forEach(cell => {
        cell.classList.remove('word-highlight-horizontal');
    });
    document.querySelectorAll('.word-highlight-vertical').forEach(cell => {
        cell.classList.remove('word-highlight-vertical');
    });
}

function hideDefinitionTooltip() {
    if (currentTooltip) {
        currentTooltip.remove();
        currentTooltip = null;
    }
}

function renderClues(theme) {
    const horizontalContainer = document.getElementById('horizontal-clues');
    const verticalContainer = document.getElementById('vertical-clues');
    
    if (horizontalContainer) {
        horizontalContainer.innerHTML = `
            <ul class="clue-list">
                ${theme.clues.horizontal.map(c => `
                    <li data-word="${c.number}" data-direction="horizontal">
                        <strong>${c.number}</strong>
                        <span>${c.description}</span>
                        <small style="color:#6366f1; margin-left:auto;">[${c.word}]</small>
                    </li>
                `).join('')}
            </ul>
        `;
    }
    
    if (verticalContainer) {
        verticalContainer.innerHTML = `
            <ul class="clue-list">
                ${theme.clues.vertical.map(c => `
                    <li data-word="${c.number}" data-direction="vertical">
                        <strong>${c.number}</strong>
                        <span>${c.description}</span>
                    </li>
                `).join('')}
            </ul>
        `;
    }
    
    // Ajouter un clic sur les indices pour surligner le mot correspondant
    document.querySelectorAll('#horizontal-clues li, #vertical-clues li').forEach(li => {
        li.addEventListener('click', () => {
            const wordNum = li.querySelector('strong')?.innerText;
            if (wordNum) {
                highlightWordByNumber(parseInt(wordNum), li.getAttribute('data-direction') || 'horizontal');
            }
        });
    });
}

function highlightWordByNumber(number, direction) {
    clearWordHighlight();
    
    if (direction === 'horizontal') {
        const row = number - 1;
        const cells = document.querySelectorAll(`.cross-table tr:nth-child(${row+1}) td`);
        cells.forEach(cell => {
            cell.classList.add('word-highlight-horizontal');
        });
        effects.showToast(`🔍 Mot horizontal n°${number} surligné`, "info");
    } else if (direction === 'vertical') {
        const col = number - 1;
        const rows = document.querySelectorAll('.cross-table tr');
        rows.forEach(row => {
            const cell = row.querySelector(`td:nth-child(${col+1})`);
            if (cell) cell.classList.add('word-highlight-vertical');
        });
        effects.showToast(`🔍 Mot vertical n°${number} surligné`, "info");
    }
    
    setTimeout(() => {
        clearWordHighlight();
    }, 3000);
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
    
    const timeElapsed = Math.floor((Date.now() - gameState.startTime) / 1000);
    const bonusPoints = Math.max(0, 300 - timeElapsed);
    updateScore(bonusPoints);
    
    effects.showToast(`✨ Bonus temps : +${bonusPoints} points ! Score total : ${gameState.score}`, "success");
}

function giveHint() {
    if (!currentThemeData) return;
    
    const dimensions = { rows: currentThemeData.grid.rows, cols: currentThemeData.grid.cols };
    gameState.hintsUsed++;
    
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
    const checkBtn = document.getElementById('checkBtn');
    if (checkBtn) {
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
    
    const hintBtn = document.getElementById('hintBtn');
    if (hintBtn) {
        const newHintBtn = hintBtn.cloneNode(true);
        hintBtn.parentNode.replaceChild(newHintBtn, hintBtn);
        newHintBtn.addEventListener('click', () => {
            giveHint();
        });
    }
    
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

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM chargé, initialisation du jeu amélioré...");
    initGame();
});
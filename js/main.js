// main.js - Initialisation et événements principaux

function renderGrid() {
    const container = document.getElementById('grid-container');
    if (!container) return;
    
    const size = currentGridData.size;
    const numberedCells = getNumberedCells();
    
    const table = document.createElement('table');
    table.className = 'cross-table';
    
    for (let i = 0; i < size; i++) {
        const tr = document.createElement('tr');
        for (let j = 0; j < size; j++) {
            const td = document.createElement('td');
            
            const input = document.createElement('input');
            input.type = 'text';
            input.maxLength = 1;
            input.className = 'letter-input';
            input.value = userGrid[i][j];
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
                        userGrid[r][c] = val;
                        const expected = currentGridData.solution[r][c];
                        if (val && val === expected) {
                            effects.animateCell(td, 'correct');
                            gameState.score += 10;
                            effects.updateScore(gameState.score);
                            checkProgress();
                        }
                    }
                    e.target.value = userGrid[r][c];
                };
            })(i,j));
            
            input.addEventListener('keydown', (e) => {
                if (e.key === ' ') {
                    e.preventDefault();
                    userGrid[i][j] = '';
                    input.value = '';
                    checkProgress();
                }
                if (e.key === 'ArrowRight' && j < size - 1) {
                    const nextInput = document.querySelector(`.cross-table tr:nth-child(${i+1}) td:nth-child(${j+2}) input`);
                    if (nextInput) nextInput.focus();
                }
                if (e.key === 'ArrowLeft' && j > 0) {
                    const prevInput = document.querySelector(`.cross-table tr:nth-child(${i+1}) td:nth-child(${j}) input`);
                    if (prevInput) prevInput.focus();
                }
                if (e.key === 'ArrowDown' && i < size - 1) {
                    const nextInput = document.querySelector(`.cross-table tr:nth-child(${i+2}) td:nth-child(${j+1}) input`);
                    if (nextInput) nextInput.focus();
                }
                if (e.key === 'ArrowUp' && i > 0) {
                    const prevInput = document.querySelector(`.cross-table tr:nth-child(${i}) td:nth-child(${j+1}) input`);
                    if (prevInput) prevInput.focus();
                }
            });
            
            td.appendChild(input);
            
            const cellNum = numberedCells.find(c => c.row === i && c.col === j);
            if (cellNum) {
                const spanNum = document.createElement('span');
                spanNum.className = 'cell-number';
                spanNum.innerText = cellNum.number;
                td.appendChild(spanNum);
            }
            
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    container.innerHTML = '';
    container.appendChild(table);
}

function renderClues() {
    const hContainer = document.getElementById('horizontal-clues');
    const vContainer = document.getElementById('vertical-clues');
    
    if (hContainer && currentGridData.clues.horizontal) {
        hContainer.innerHTML = `<ul class="clue-list">${currentGridData.clues.horizontal.map(c => `<li><strong>${c.num}</strong><span>${c.desc}</span></li>`).join('')}</ul>`;
    }
    
    if (vContainer && currentGridData.clues.vertical) {
        vContainer.innerHTML = `<ul class="clue-list">${currentGridData.clues.vertical.map(c => `<li><strong>${c.num}</strong><span>${c.desc}</span></li>`).join('')}</ul>`;
    }
}

// Initialisation des événements
function init() {
    loadProgress();
    
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.theme-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const theme = btn.dataset.theme;
            const unlockedLevel = gameState.unlockedLevels[theme] || 1;
            gameState.currentTheme = theme;
            gameState.currentLevel = unlockedLevel;
            loadTheme(theme, unlockedLevel);
            updateLevelUI();
        });
    });
    
    document.querySelectorAll('.level-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.disabled) return;
            const level = parseInt(btn.dataset.level);
            gameState.currentLevel = level;
            loadTheme(gameState.currentTheme, level);
        });
    });
    
    document.getElementById('checkBtn')?.addEventListener('click', () => {
        let allCorrect = true;
        for (let i = 0; i < currentGridData.size; i++) {
            for (let j = 0; j < currentGridData.size; j++) {
                if (userGrid[i][j] !== currentGridData.solution[i][j]) {
                    allCorrect = false;
                }
            }
        }
        if (allCorrect && gameState.solvedCells === gameState.totalCells) handleVictory();
        else if (allCorrect) effects.showToast("✅ Excellent ! Continuez !", "success");
        else effects.showToast("❌ Certaines lettres sont incorrectes", "error");
    });
    
    document.getElementById('resetBtn')?.addEventListener('click', resetGame);
    document.getElementById('hintBtn')?.addEventListener('click', giveHint);
    document.getElementById('newGameBtn')?.addEventListener('click', () => {
        resetGame();
        startTimer();
        effects.showToast("🎮 Nouvelle partie !", "success");
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`${btn.dataset.tab}-clues`).classList.add('active');
        });
    });
    
    // Curseur personnalisé
    const cursor = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        if (cursor) cursor.style.left = e.clientX + 'px';
        if (cursor) cursor.style.top = e.clientY + 'px';
    });
    
    loadTheme('scolaire', 1);
}

// Démarrage
init();
// game-controller.js - Logique du jeu simplifiée
const GameController = (function() {
    let userGrid = [];
    let rows = 5, cols = 5;
    let solutionGetter = null;
    let onUpdateCallback = null;

    function init(dimensions, solutionFn, updateCallback) {
        rows = dimensions.rows;
        cols = dimensions.cols;
        solutionGetter = solutionFn;
        onUpdateCallback = updateCallback;
        
        userGrid = Array(rows).fill().map(() => Array(cols).fill(''));
        console.log("GameController initialisé:", {rows, cols});
    }

    function setLetter(row, col, letter) {
        if (row >= 0 && row < rows && col >= 0 && col < cols) {
            const upperLetter = letter.toUpperCase();
            if (/[A-Z]/.test(upperLetter) || upperLetter === '') {
                userGrid[row][col] = upperLetter;
                if (onUpdateCallback) onUpdateCallback(row, col, upperLetter);
                return true;
            }
        }
        return false;
    }

    function getLetter(row, col) {
        if (row >= 0 && row < rows && col >= 0 && col < cols) {
            return userGrid[row]?.[col] || '';
        }
        return '';
    }

    function checkGrid() {
        let isPerfect = true;
        let filledCount = 0;
        const totalCells = rows * cols;
        
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                const userVal = userGrid[i][j] || '';
                const expected = solutionGetter(i, j);
                if (userVal === '') {
                    isPerfect = false;
                } else if (userVal !== expected) {
                    isPerfect = false;
                }
                if (userVal !== '') filledCount++;
            }
        }
        
        if (isPerfect && filledCount === totalCells) {
            return { success: true, message: "🎉 Félicitations ! Grille complète et correcte ! 🎉", color: "#2b6e3c" };
        } else if (filledCount === totalCells && !isPerfect) {
            return { success: false, message: "❌ Certaines lettres sont incorrectes. Vérifie les indices !", color: "#b34e3a" };
        } else {
            return { success: false, message: `📝 Encore ${totalCells - filledCount} case(s) vide(s). Continue !`, color: "#b46f2a" };
        }
    }

    function resetGrid() {
        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                userGrid[i][j] = '';
                if (onUpdateCallback) onUpdateCallback(i, j, '');
            }
        }
    }

    function getFullGrid() {
        return userGrid.map(row => [...row]);
    }

    return {
        init,
        setLetter,
        getLetter,
        checkGrid,
        resetGrid,
        getFullGrid
    };
})();
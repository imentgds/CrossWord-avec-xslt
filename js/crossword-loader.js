// crossword-loader.js - Chargement XML + requêtes XPath
const CrosswordLoader = (function() {
    let xmlDoc = null;
    let solutionMatrix = [];
    let rows = 5, cols = 5;
    let rawXmlString = null;

    async function loadXML(url) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            const xmlString = await response.text();
            rawXmlString = xmlString;
            const parser = new DOMParser();
            xmlDoc = parser.parseFromString(xmlString, "application/xml");
            
            // Vérifier les erreurs de parsing
            const parseError = xmlDoc.querySelector("parsererror");
            if (parseError) {
                throw new Error("Erreur de syntaxe XML: " + parseError.textContent);
            }
            
            extractGridData();
            console.log("XML chargé avec succès");
            return true;
        } catch (error) {
            console.error("Erreur chargement XML:", error);
            // Utiliser les données par défaut en cas d'erreur
            useDefaultData();
            return false;
        }
    }

    function useDefaultData() {
        console.log("Utilisation des données par défaut");
        rows = 5;
        cols = 5;
        solutionMatrix = [
            ['N','A','G','E','S'],
            ['C','A','H','I','E'],
            ['R','R','E','T','E'],
            ['C','L','A','S','S'],
            ['E','T','U','I','S']
        ];
        
        // Créer un faux xmlDoc pour la compatibilité
        const defaultXmlString = `<?xml version="1.0"?><crossword><grid rows="5" cols="5"/><solutionGrid>
            <row>NAGES</row><row>CAHIE</row><row>RRETE</row><row>CLASS</row><row>ETUIS</row>
        </solutionGrid></crossword>`;
        xmlDoc = new DOMParser().parseFromString(defaultXmlString, "application/xml");
    }

    function extractGridData() {
        const gridNode = xmlDoc.querySelector("grid");
        if (gridNode) {
            rows = parseInt(gridNode.getAttribute("rows")) || 5;
            cols = parseInt(gridNode.getAttribute("cols")) || 5;
        }
        
        // Récupérer la grille solution via XPath
        const rowsNodes = xmlDoc.querySelectorAll("solutionGrid row");
        if (rowsNodes.length > 0) {
            solutionMatrix = [];
            rowsNodes.forEach(rowNode => {
                solutionMatrix.push(rowNode.textContent.split(''));
            });
        } else {
            useDefaultData();
        }
    }

    // Exemple de requête XPath pour récupérer les numéros d'indice
    function getNumberedCells() {
        if (!xmlDoc) return [];
        try {
            const evaluator = new XPathEvaluator();
            const cellsWithNumbers = evaluator.evaluate(
                '//cell[@number > "0"]', 
                xmlDoc, 
                null, 
                XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, 
                null
            );
            
            const result = [];
            for (let i = 0; i < cellsWithNumbers.snapshotLength; i++) {
                const cell = cellsWithNumbers.snapshotItem(i);
                result.push({
                    row: parseInt(cell.getAttribute("row")),
                    col: parseInt(cell.getAttribute("col")),
                    number: parseInt(cell.getAttribute("number"))
                });
            }
            return result;
        } catch (error) {
            console.warn("Erreur XPath:", error);
            // Retourner les numéros par défaut
            return [
                {row:0, col:0, number:1},
                {row:1, col:0, number:2},
                {row:2, col:0, number:3},
                {row:3, col:0, number:4},
                {row:4, col:0, number:5}
            ];
        }
    }

    function getSolutionAt(row, col) {
        return solutionMatrix[row]?.[col] || '';
    }

    function getClues() {
        if (!xmlDoc) return [];
        const clues = [];
        const clueNodes = xmlDoc.querySelectorAll("clue");
        clueNodes.forEach(node => {
            clues.push({
                number: node.getAttribute("number"),
                direction: node.getAttribute("direction"),
                description: node.querySelector("description")?.textContent || "",
                short: node.querySelector("short")?.textContent || ""
            });
        });
        
        // Si pas d'indices trouvés, utiliser les valeurs par défaut
        if (clues.length === 0) {
            return [
                {number: "1", direction: "horizontal", description: "Action de nager (NAGES)"},
                {number: "2", direction: "horizontal", description: "Désordre, fouillis (CAHIE)"},
                {number: "3", direction: "horizontal", description: "Suite répétitive, redite (RRETE)"},
                {number: "4", direction: "horizontal", description: "Groupe d'élèves (CLASS)"},
                {number: "5", direction: "horizontal", description: "Pochette à crayons (ETUIS)"}
            ];
        }
        return clues;
    }

    function getDimensions() {
        return { rows, cols };
    }

    function getRawXmlString() {
        return rawXmlString;
    }

    return {
        loadXML,
        getSolutionAt,
        getClues,
        getDimensions,
        getNumberedCells,
        getRawDoc: () => xmlDoc,
        getRawXmlString
    };
})();
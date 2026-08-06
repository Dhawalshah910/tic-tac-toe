document.addEventListener('DOMContentLoaded', () => {
    // Game state
    let board = Array(9).fill(null);
    let isXNext = true;
    let winner = null;
    let winningLine = [];
    let gameStats = { x: 0, o: 0, draws: 0 };
    
    // DOM elements
    const cells = document.querySelectorAll('.cell');
    const gameStatus = document.getElementById('gameStatus');
    const currentPlayerEl = document.getElementById('currentPlayer');
    const xWinsEl = document.getElementById('xWins');
    const oWinsEl = document.getElementById('oWins');
    const drawsEl = document.getElementById('draws');
    const newGameBtn = document.getElementById('newGameBtn');
    const resetStatsBtn = document.getElementById('resetStatsBtn');
    const confettiContainer = document.getElementById('confettiContainer');
    
    // Winning patterns
    const winningPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonals
    ];
    
    // Initialize game
    initGame();
    
    // Event listeners
    cells.forEach(cell => {
        cell.addEventListener('click', () => handleCellClick(cell));
    });
    
    newGameBtn.addEventListener('click', resetGame);
    resetStatsBtn.addEventListener('click', resetStats);
    
    function initGame() {
        updateBoard();
        updateStatus();
        updateStats();
    }
    
    function handleCellClick(cell) {
        const index = parseInt(cell.getAttribute('data-index'));
        
        // Check if cell is already filled or game has ended
        if (board[index] || winner) return;
        
        // Update board
        board[index] = isXNext ? 'X' : 'O';
        
        // Check for winner
        const result = checkWinner(board);
        if (result) {
            winner = result.winner;
            winningLine = result.line;
            gameStats[winner.toLowerCase()]++;
            updateStats();
            showConfetti();
        } else if (board.every(cell => cell !== null)) {
            // Check for draw
            winner = 'draw';
            gameStats.draws++;
            updateStats();
        } else {
            // Switch player
            isXNext = !isXNext;
        }
        
        // Update UI
        updateBoard();
        updateStatus();
    }
    
    function checkWinner(squares) {
        for (let pattern of winningPatterns) {
            const [a, b, c] = pattern;
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line: pattern };
            }
        }
        return null;
    }
    
    function updateBoard() {
        cells.forEach((cell, index) => {
            cell.textContent = board[index] || '';
            cell.className = 'cell';
            
            if (board[index]) {
                cell.classList.add(board[index].toLowerCase());
            }
            
            if (winningLine.includes(index)) {
                cell.classList.add('winner-animation');
            }
        });
    }
    
    function updateStatus() {
        if (winner) {
            if (winner === 'draw') {
                gameStatus.innerHTML = `
                    <div class="text-2xl font-semibold text-gray-700">
                        🤝 It's a Draw!
                    </div>
                `;
            } else {
                gameStatus.innerHTML = `
                    <div class="text-2xl font-semibold">
                        🎉 Player <span class="${winner === 'X' ? 'text-red-500' : 'text-blue-500'}">${winner}</span> Wins!
                    </div>
                `;
            }
        } else {
            currentPlayerEl.textContent = isXNext ? 'X' : 'O';
            currentPlayerEl.className = isXNext ? 'text-red-500' : 'text-blue-500';
        }
    }
    
    function updateStats() {
        xWinsEl.textContent = gameStats.x;
        oWinsEl.textContent = gameStats.o;
        drawsEl.textContent = gameStats.draws;
    }
    
    function resetGame() {
        board = Array(9).fill(null);
        isXNext = true;
        winner = null;
        winningLine = [];
        updateBoard();
        updateStatus();
    }
    
    function resetStats() {
        gameStats = { x: 0, o: 0, draws: 0 };
        updateStats();
        resetGame();
    }
    
    function showConfetti() {
        // Clear previous confetti
        confettiContainer.innerHTML = '';
        
        // Create new confetti
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.animationDelay = `${Math.random() * 3}s`;
            confetti.style.backgroundColor = [
                '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'
            ][Math.floor(Math.random() * 5)];
            
            confettiContainer.appendChild(confetti);
        }
        
        // Remove confetti after animation completes
        setTimeout(() => {
            confettiContainer.innerHTML = '';
        }, 3000);
    }
});
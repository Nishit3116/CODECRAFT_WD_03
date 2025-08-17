class TicTacToe {
  // Pure win check for board simulation (no UI side effects)
  isWinningBoard(board, player) {
    for (const condition of this.winningConditions) {
      const [a, b, c] = condition
      if (board[a] === player && board[b] === player && board[c] === player) {
        return true
      }
    }
    return false
  }
  constructor() {
    this.board = Array(9).fill("")
    this.currentPlayer = "X"
    this.gameActive = true
    this.gameMode = "twoPlayer" // 'twoPlayer' or 'ai'
    this.scores = {
      X: 0,
      O: 0,
      draw: 0,
    }

    this.winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // Rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // Columns
      [0, 4, 8],
      [2, 4, 6], // Diagonals
    ]

    this.initializeGame()
  }

  initializeGame() {
    this.bindEvents()
    this.updateDisplay()
  }

  bindEvents() {
    // Cell clicks
    document.querySelectorAll(".cell").forEach((cell) => {
      cell.addEventListener("click", (e) => this.handleCellClick(e))
    })

    // Game mode buttons
    document.getElementById("twoPlayerBtn").addEventListener("click", () => {
      this.setGameMode("twoPlayer")
    })

    document.getElementById("aiPlayerBtn").addEventListener("click", () => {
      this.setGameMode("ai")
    })

    // Control buttons
    document.getElementById("resetBtn").addEventListener("click", () => {
      this.resetGame()
    })

    document.getElementById("newGameBtn").addEventListener("click", () => {
      this.newGame()
    })
  }

  setGameMode(mode) {
    this.gameMode = mode

    // Update button states
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.remove("active")
    })

    if (mode === "twoPlayer") {
      document.getElementById("twoPlayerBtn").classList.add("active")
    } else {
      document.getElementById("aiPlayerBtn").classList.add("active")
    }

    this.resetGame()
  }

  handleCellClick(event) {
    const cellIndex = Number.parseInt(event.target.getAttribute("data-index"))

    if (this.board[cellIndex] !== "" || !this.gameActive) {
      return
    }

    this.makeMove(cellIndex, this.currentPlayer)

    if (this.gameActive && this.gameMode === "ai" && this.currentPlayer === "O") {
      // AI move with slight delay for better UX
      setTimeout(() => {
        this.makeAIMove()
      }, 500)
    }
  }

  makeMove(index, player) {
    this.board[index] = player
    this.updateCell(index, player)

    if (this.checkWinner()) {
      this.handleGameEnd("win")
    } else if (this.checkDraw()) {
      this.handleGameEnd("draw")
    } else {
      this.currentPlayer = this.currentPlayer === "X" ? "O" : "X"
      this.updateDisplay()
    }
  }

  makeAIMove() {
    if (!this.gameActive) return

    const bestMove = this.getBestMove()
    this.makeMove(bestMove, "O")
  }

  getBestMove() {
    // Try to win
    for (let i = 0; i < 9; i++) {
      if (this.board[i] === "") {
        const testBoard = [...this.board]
        testBoard[i] = "O"
        if (this.isWinningBoard(testBoard, "O")) {
          return i
        }
      }
    }

    // Try to block player from winning
    for (let i = 0; i < 9; i++) {
      if (this.board[i] === "") {
        const testBoard = [...this.board]
        testBoard[i] = "X"
        if (this.isWinningBoard(testBoard, "X")) {
          return i
        }
      }
    }

    // Take center if available
    if (this.board[4] === "") {
      return 4
    }

    // Take corners
    const corners = [0, 2, 6, 8]
    const availableCorners = corners.filter((corner) => this.board[corner] === "")
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)]
    }

    // Take any available space
    const availableMoves = this.board.map((cell, index) => (cell === "" ? index : null)).filter((val) => val !== null)

    return availableMoves[Math.floor(Math.random() * availableMoves.length)]
  }

  checkWinner() {
    for (const condition of this.winningConditions) {
      const [a, b, c] = condition
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        this.highlightWinningCells(condition)
        return true
      }
    }
    return false
  }

  checkDraw() {
    return this.board.every((cell) => cell !== "")
  }

  highlightWinningCells(winningCondition) {
    winningCondition.forEach((index) => {
      document.querySelector(`[data-index="${index}"]`).classList.add("winning")
    })
  }

  handleGameEnd(result) {
    this.gameActive = false

    if (result === "win") {
      this.scores[this.currentPlayer]++
      const playerName = this.gameMode === "ai" && this.currentPlayer === "O" ? "AI" : `Player ${this.currentPlayer}`
      this.showStatus(`${playerName} Wins! 🎉`, "winner")
    } else {
      this.scores.draw++
      this.showStatus("It's a Draw! 🤝", "draw")
    }

    this.updateScoreboard()
  }

  showStatus(message, className = "") {
    const statusElement = document.getElementById("gameStatus")
    statusElement.textContent = message
    statusElement.className = `game-status ${className}`
  }

  updateCell(index, player) {
    const cell = document.querySelector(`[data-index="${index}"]`)
    cell.textContent = player
    cell.classList.add("taken", player.toLowerCase())
  }

  updateDisplay() {
    if (this.gameActive) {
      const playerName = this.gameMode === "ai" && this.currentPlayer === "O" ? "AI" : `Player ${this.currentPlayer}`
      document.getElementById("currentPlayerText").textContent = `${playerName}'s Turn`
      this.showStatus("")
    }
  }

  updateScoreboard() {
    document.getElementById("scoreX").textContent = this.scores.X
    document.getElementById("scoreO").textContent = this.scores.O
    document.getElementById("scoreDraw").textContent = this.scores.draw
  }

  resetGame() {
    this.board = Array(9).fill("")
    this.currentPlayer = "X"
    this.gameActive = true

    // Clear board display
    document.querySelectorAll(".cell").forEach((cell) => {
      cell.textContent = ""
      cell.className = "cell"
    })

    this.updateDisplay()
  }

  newGame() {
    this.resetGame()
    this.scores = { X: 0, O: 0, draw: 0 }
    this.updateScoreboard()
  }
}

// Initialize the game when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new TicTacToe()
})

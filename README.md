# Tic-Tac-Toe

A clean, responsive Tic-Tac-Toe game built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies. Play against a friend, track wins across rounds, and enjoy a little confetti celebration when someone wins.

## Features

- 🎮 **Classic 3x3 gameplay** for two players (X and O)
- 🏆 **Win detection** across all 8 winning patterns (rows, columns, diagonals)
- 🤝 **Draw detection** when the board fills with no winner
- ✨ **Winning line highlight** — the three winning cells are visually marked
- 🎉 **Confetti animation** on every win
- 📊 **Persistent scoreboard** tracking X wins, O wins, and draws across rounds
- 🔄 **New Game** button to reset the board while keeping the score
- 🧹 **Reset Stats** button to clear the scoreboard entirely
- 📱 **Responsive design** that works on desktop and mobile

## Demo

Open `index.html` in any modern browser — that's it, no build step or server required.

## Project Structure

```
tic-tac-toe/
├── index.html      # Game markup and layout
├── style.css        # Styling, layout, and animations
├── script.js        # Game logic and interactivity
└── README.md         # You're here!
```

## How to Play

1. Open the game in your browser.
2. Player **X** always goes first — click any empty cell to place a mark.
3. Players alternate turns until either:
   - A player gets **three in a row** (horizontally, vertically, or diagonally) → that player wins 🎉
   - The board fills up with no winner → it's a **draw** 🤝
4. Click **New Game** to play again with the same score, or **Reset Stats** to start the scoreboard from zero.

## How It Works

The game logic is driven by a simple state model in `script.js`:

- `board` — a 9-element array representing the grid (`null`, `'X'`, or `'O'`)
- `isXNext` — tracks whose turn it is
- `winner` — set to `'X'`, `'O'`, `'draw'`, or `null`
- `winningLine` — stores the indices of the winning combination for highlighting

On every move, the game checks the board against 8 predefined winning patterns:

```js
const winningPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];
```

If a match is found, the winner is recorded, the scoreboard updates, and a burst of confetti fires. If no match is found and the board is full, the game declares a draw.

## Customization Ideas

Want to extend the game? Here are some ideas:

- 🤖 Add a single-player mode with a simple AI (minimax algorithm)
- 🌓 Add a dark mode toggle
- 🔊 Add sound effects for moves and wins
- 💾 Persist stats across browser sessions with `localStorage`
- ⏱️ Add a move timer or turn countdown

## Tech Stack

- **HTML** — game structure and layout
- **CSS** — styling, grid layout, and confetti/win animations
- **JavaScript (Vanilla)** — game state, win/draw logic, DOM updates

## License

Free to use, modify, and share for personal or educational purposes.

---

Made with ❤️ and a bit of friendly competition.

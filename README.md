# Bloom & Play - Tic-Tac-Toe

Bloom & Play is a visually polished and responsive Tic-Tac-Toe web application built using HTML, CSS, and JavaScript. The project combines classic game logic with a soft pastel aesthetic, interactive animations, decorative background patterns, and an AI-powered game mode.

## Features

* Two-player game mode
* Player vs AI game mode
* Minimax-based AI opponent
* Automatic win and draw detection
* Animated winning line
* Interactive X and O animations
* Live player turn indicator
* Score tracking for wins and draws
* New Game functionality
* Reset Score functionality
* Game result modal
* Animated confetti on winning
* Responsive design for desktop, tablet, and mobile
* Pastel pink, lavender, and sage color palette
* Decorative floral, heart, and dot background patterns
* Glassmorphism-inspired interface
* Smooth hover and transition effects
* No external images or assets required

## Technologies Used

* HTML5
* CSS3
* JavaScript
* Google Fonts
* CSS Animations
* DOM Manipulation
* Minimax Algorithm

## Project Structure

```text
tic-tac-toe/
│
├── index.html
├── style.css
└── script.js
```

## How It Works

The application maintains the current state of the game using a JavaScript array representing the nine cells of the board.

When a player selects a cell:

1. The selected cell is updated with the player's symbol.
2. The game checks all possible winning combinations.
3. If a player has three matching symbols in a row, the game ends.
4. If all cells are filled without a winner, the game is declared a draw.
5. In AI mode, the computer calculates its move using the Minimax algorithm.
6. The scoreboard is updated after every completed game.

## Game Modes

### Two Players

Two players can play against each other on the same device.

### Play with AI

The player controls X while the AI controls O. The AI uses the Minimax algorithm to evaluate possible moves and select an optimal move.

## Design

The interface follows a soft, feminine visual style using:

* Pastel pink
* Lavender
* Sage green
* Cream backgrounds
* Rounded cards
* Glassmorphism effects
* Floral decorations
* Subtle shadows
* Animated interactions

The background uses CSS-generated patterns and decorative elements, so no image files are required.

## How to Run

No installation or build process is required.

### 1. Clone the repository

```bash
git clone https://github.com/your-username/bloom-and-play-tic-tac-toe.git
```

### 2. Open the project

Navigate into the project folder:

```bash
cd bloom-and-play-tic-tac-toe
```

### 3. Launch the application

Open `index.html` directly in your browser.

Alternatively, use the Live Server extension in Visual Studio Code for a better development experience.

## Future Improvements

* Add player name customization
* Add difficulty levels for the AI
* Add sound effects
* Add game history
* Add localStorage for persistent scores
* Add customizable themes
* Add online multiplayer
* Add leaderboard functionality

## Author

Bhumi Rana

## License

This project is open source and available for learning, modification, and personal use.


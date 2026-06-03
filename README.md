# Tic-Tac-Toe

A modern browser-based Tic-Tac-Toe game built using **HTML, CSS, and JavaScript**. The project focuses on frontend development concepts such as DOM manipulation, event handling, state management, responsive design, animations, and persistent storage using LocalStorage.

## Features

* Two-player Tic-Tac-Toe gameplay (X vs O)
* Win detection for all possible winning combinations
* Draw detection
* Restart game functionality
* Persistent scoreboard using LocalStorage
* Reset scoreboard option
* Responsive design for different screen sizes
* Animated highlighting of winning cells
* Modern dark-themed user interface

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* LocalStorage API

## Project Structure

```text
tic-tac-toe/
│
├── index.html
├── style.css
└── script.js
```

## Live Demo

The project is deployed using GitHub Pages and can be accessed here:

**Live Website:** https://pranavdeep246-stack.github.io/Tic-Tac-Toe/

## Repository

**GitHub Repository:** https://github.com/pranavdeep246-stack/Tic-Tac-Toe


## How to Run

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Open the project folder.

3. Open `index.html` in a web browser.

Alternatively, you can run the project using the VS Code Live Server extension.

## Implementation Details

### Game State Management

The game board is represented using a JavaScript array containing 9 elements, where each element corresponds to a cell on the board.

### Win Detection

The game checks all possible winning combinations after every move. If a winning combination is found, the winning cells are highlighted and the game ends.

### Score Persistence

The scoreboard is stored using the browser's LocalStorage API. Scores remain available even after refreshing the page.

### Responsive Design

CSS Grid and media queries are used to ensure the game remains playable on different screen sizes.

## Why I Chose This Project

I selected Tic-Tac-Toe because it is a compact project that demonstrates several important frontend development concepts(and also because it would take very less time to finish):

* DOM manipulation
* Event-driven programming
* State management
* Responsive UI design
* LocalStorage usage
* Code organization and readability

The project helped me strengthen my understanding of JavaScript logic while creating a polished and interactive user experience.

## Future Improvements

* Single-player mode against an AI opponent
* Minimax algorithm for unbeatable AI
* Dark/Light theme toggle
* Sound effects and enhanced animations
* Player name customization

## Author

Pranav

# Colorful Memory Match Game

The **Colorful Memory Match Game** is a simple, interactive browser-based game built using **HTML**, **CSS**, and **JavaScript**. Players must match colored cards within a limited amount of time. The game tracks the player's score and allows the user to restart anytime.

---

## Features

- Dynamic card generation using JavaScript  
- Randomized shuffling for each new game  
- Countdown timer (30 seconds)  
- Score tracking system  
- Responsive layout design  
- Start/Restart button  
- Smooth card reveal and match-checking logic

---

## Technologies Used

- HTML5  
- CSS3  
- Vanilla JavaScript (ES6)

---

## Folder Structure

/your-repo
│
├── index.html
├── colorfulGame.css
├── colorful_memory_game.js
└── README.md


---

## How to Play

1. Press **Start/Restart** to begin.
2. The timer will start counting down from **30 seconds**.
3. Click on cards to reveal their colors.
4. Select two cards:
   - If they match, your score increases and the cards remain visible.
   - If they do not match, they flip back after a short delay.
5. Continue matching as many pairs as possible before the timer ends.
6. When time runs out, the game stops and you may restart.

---

## How to Run the Game Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/your-repo.git
   
2. Navigate to the project directory:
   cd your-repo
Open the index.html file in your browser:

Double-click the file

Or run a local development server:
npx live-server

JavaScript Logic Overview
shuffle(array)

Implements the Fisher–Yates shuffle algorithm to randomize card positions.

generateCards()

Creates and displays card elements dynamically based on the shuffled color list.

handleCardClick(event)

Handles clicking on a card, revealing its color, and selecting it for matching.

checkMatch()

Compares two selected cards:

If they match, they stay open and score increases.

If not, they flip back to the default state.

startGame()

Initializes the game by resetting all states, regenerating cards, and starting the timer.

startGameTimer()

Counts down from 30 seconds and ends the game when time reaches zero.

Future Enhancements

Add card flip animations

Add sound effects

Add difficulty levels

Improve mobile responsiveness

Store high scores in LocalStorage

License

This project is free for learning, development, and personal use.

---

If you'd like, I can also generate a professional GitHub description, issue templates, or contribution guidelines.

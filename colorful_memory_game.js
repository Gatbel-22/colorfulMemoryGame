const colors = [
  "red",
  "blue",
  "green",
  "purple",
  "orange",
  "pink",
  "red",
  "blue",
  "green",
  "purple",
  "orange",
  "pink",
];

let cards = [];
let selectedCards = [];
let score = 0;
let timeLeft = 30;
let gameInterval;

const startbtn = document.getElementById("startbtn");
const gameContainer = document.getElementById("game-container");
const scoreElement = document.getElementById("score");
const timerElement = document.getElementById("timer");

// Shuffle function
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Generate card elements
function generateCards() {
  for (const color of cards) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.color = color;
    card.textContent = "?";
    gameContainer.appendChild(card);
  }
}

// Card click handler
function handleCardClick(event) {
  const card = event.target;

  // Ignore invalid or matched cards
  if (!card.classList.contains("card") || card.classList.contains("matched"))
    return;

  // Prevent selecting more than 2 cards
  if (selectedCards.length === 2) return;

  card.textContent = card.dataset.color;
  card.style.backgroundColor = card.dataset.color;

  selectedCards.push(card);

  if (selectedCards.length === 2) {
    setTimeout(checkMatch, 500);
  }
}

// Check if two selected cards match
function checkMatch() {
  const [card1, card2] = selectedCards;

  if (card1.dataset.color === card2.dataset.color) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    score += 10;
  } else {
    // Reset cards
    card1.textContent = "?";
    card2.textContent = "?";
    card1.style.backgroundColor = "";
    card2.style.backgroundColor = "";
  }

  scoreElement.textContent = `Score: ${score}`;
  selectedCards = [];
}

// Start the game
function startGame() {
  clearInterval(gameInterval); // stop previous timer

  timeLeft = 30;
  score = 0;
  selectedCards = [];

  startbtn.disabled = true;
  scoreElement.textContent = `Score: ${score}`;
  timerElement.textContent = `Time Left: ${timeLeft}`;

  cards = shuffle(colors.concat(colors));

  gameContainer.innerHTML = "";
  generateCards();

  gameContainer.addEventListener("click", handleCardClick);

  startGameTimer();
}

// Timer
function startGameTimer() {
  gameInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Time Left: ${timeLeft}`;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      alert("Game Over!");
      startbtn.disabled = false;
    }
  }, 1000);
}

startbtn.addEventListener("click", startGame);

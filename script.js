const allEmojis = ['💜', '💙', '💚', '💖', '🧡', '💛', '🔮', '✨', '🔥', '🌟', '🍀', '🍎', '🌈', '⚡️', '🎵', '🎮'];
let currentLevel = 0;
let cards = [];
let flippedCards = [];
let matchedCount = 0;
let busy = false;

const game = document.getElementById('game');
const message = document.getElementById('message');
const levelButtons = document.querySelectorAll('.level-btn');

function setGrid(cols, rows) {
  game.style.gridTemplateColumns = `repeat(${cols}, 100px)`;
  game.style.gridTemplateRows = `repeat(${rows}, 100px)`;
}

function shuffle(array) {
  let currentIndex = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

function startLevel(level) {
  if (busy) return;
  busy = true;
  currentLevel = level;
  matchedCount = 0;
  flippedCards = [];
  message.textContent = "Memorize the cards!";

  let pairs, cols, rows;
  if (level === 1) {
    pairs = 4;
    cols = 4;
    rows = 2;
  } else if (level === 2) {
    pairs = 6;
    cols = 4;
    rows = 3;
  } else {
    pairs = 8;
    cols = 4;
    rows = 4;
  }
  setGrid(cols, rows);

  let levelEmojis = allEmojis.slice(0, pairs);
  let cardEmojis = shuffle([...levelEmojis, ...levelEmojis]);

  game.innerHTML = '';

  cardEmojis.forEach(emoji => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;

    const front = document.createElement('div');
    front.classList.add('front');
    front.textContent = emoji;

    const back = document.createElement('div');
    back.classList.add('back');

    card.appendChild(front);
    card.appendChild(back);

    game.appendChild(card);
  });

  cards = Array.from(document.querySelectorAll('.card'));

  cards.forEach(card => card.classList.add('flipped'));

  setTimeout(() => {
    cards.forEach(card => card.classList.remove('flipped'));
    message.textContent = "Start matching!";
    busy = false;
    addCardListeners();
  }, 3000);
}

function addCardListeners() {
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (busy) return;
      if (card.classList.contains('flipped')) return;
      flipCard(card);
    });
  });
}

function flipCard(card) {
  if (flippedCards.length === 2) return;

  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  busy = true;
  const [card1, card2] = flippedCards;

  if (card1.dataset.emoji === card2.dataset.emoji) {
    matchedCount += 2;
    flippedCards = [];
    busy = false;

    if (matchedCount === cards.length) {
      message.textContent = "You won! 🎉";
    }
  } else {
    setTimeout(() => {
      card1.classList.remove('flipped');
      card2.classList.remove('flipped');
      flippedCards = [];
      busy = false;
    }, 1000);
  }
}

levelButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    startLevel(parseInt(btn.dataset.level));
  });
});

const SIZE = 15;

const pictures = [
  [
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,1,0,0,0,0,0,1,1,0,0,0],
    [0,0,1,1,1,1,0,0,0,1,1,1,1,0,0],
    [0,1,1,1,1,1,1,0,1,1,1,1,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
    [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  [
    [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,0,0,1,1,1,1,1,0,0,1,1,0],
    [0,1,1,0,0,1,1,1,1,1,0,0,1,1,0],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,0,0,0,0,0,0,0,0,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,0,1,1,1],
    [0,1,1,1,0,0,0,0,0,0,0,1,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
    [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
  ],
  [
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
    [0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
    [0,0,0,0,1,1,1,1,1,1,1,0,0,0,0],
    [0,0,0,1,1,1,1,1,1,1,1,1,0,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
    [0,0,1,1,1,1,1,1,1,1,1,1,1,0,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],
    [0,0,0,0,0,1,1,1,1,1,0,0,0,0,0],
    [0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]
  ]
];

const game = document.getElementById('game');
const msg = document.getElementById('msg');

let currentPicture = [];
let userGrid = [];
let checked = false;

function getRowClues(row) {
  const clues = [];
  let count = 0;
  for (let v of row) {
    if (v === 1) count++;
    else if (count > 0) { clues.push(count); count = 0; }
  }
  if (count > 0) clues.push(count);
  return clues.length ? clues : [0];
}

function getColClues(col) {
  const clues = [];
  let count = 0;
  for (let r = 0; r < SIZE; r++) {
    if (currentPicture[r][col] === 1) count++;
    else if (count > 0) { clues.push(count); count = 0; }
  }
  if (count > 0) clues.push(count);
  return clues.length ? clues : [0];
}

function draw() {
  game.innerHTML = '';

  const corner = document.createElement('div');
  corner.className = 'cell';
  corner.style.background = '#ccc';
  game.appendChild(corner);

  for (let c = 0; c < SIZE; c++) {
    const clue = document.createElement('div');
    clue.className = 'cell clue clue-col';
    clue.textContent = getColClues(c).join('\n');
    clue.style.whiteSpace = 'pre-line';
    if (c === 4 || c === 9) clue.classList.add('thick-right');
    game.appendChild(clue);
  }

  for (let r = 0; r < SIZE; r++) {
    const rowClue = document.createElement('div');
    rowClue.className = 'cell clue clue-row';
    rowClue.textContent = getRowClues(currentPicture[r]).join(' ');
    if (r === 4 || r === 9) rowClue.classList.add('thick-bottom');
    game.appendChild(rowClue);

    for (let c = 0; c < SIZE; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell board-cell';

      const v = userGrid[r][c];
      if (v === 1) cell.classList.add('filled');
      else if (v === 2) cell.classList.add('marked');

      if (c === 4 || c === 9) cell.classList.add('thick-right');
      if (r === 4 || r === 9) cell.classList.add('thick-bottom');

      if (checked) {
        if (v === 1 && currentPicture[r][c] !== 1) cell.style.background = '#f88';
        else if (v !== 1 && currentPicture[r][c] === 1) cell.style.background = '#ffd';
      }

      cell.addEventListener('click', () => {
        userGrid[r][c] = (userGrid[r][c] + 1) % 3;
        checked = false;
        msg.textContent = '';
        draw();
      });

      game.appendChild(cell);
    }
  }
}

function checkSolution() {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const want = currentPicture[r][c] === 1 ? 1 : 0;
      if (userGrid[r][c] === 1 && want !== 1) {
        checked = true;
        draw();
        msg.textContent = 'Неверно, есть ошибки';
        msg.style.color = '#d00';
        return;
      }
      if (want === 1 && userGrid[r][c] !== 1) {
        checked = true;
        draw();
        msg.textContent = 'Не все клетки заполнены';
        msg.style.color = '#d00';
        return;
      }
    }
  }
  checked = false;
  draw();
  msg.textContent = 'Картинка верная';
  msg.style.color = '#080';
}

function newGame() {
  currentPicture = pictures[Math.floor(Math.random() * pictures.length)];
  userGrid = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  checked = false;
  msg.textContent = '';
  draw();
}

function clearBoard() {
  userGrid = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
  checked = false;
  msg.textContent = '';
  draw();
}

newGame();
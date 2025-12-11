// Minesweeper game logic utilities

export const DIFFICULTIES = {
  beginner: { width: 9, height: 9, mines: 10 },
  intermediate: { width: 16, height: 16, mines: 40 },
  expert: { width: 30, height: 16, mines: 99 }
};

export const CELL_STATES = {
  HIDDEN: 'hidden',
  REVEALED: 'revealed',
  FLAGGED: 'flagged',
  QUESTIONED: 'questioned'
};

export const GAME_STATES = {
  READY: 'ready',
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost'
};

// Create a new board with mines randomly placed
export function createBoard(width, height, mines) {
  const board = [];
  
  // Initialize empty board
  for (let y = 0; y < height; y++) {
    board[y] = [];
    for (let x = 0; x < width; x++) {
      board[y][x] = {
        isMine: false,
        state: CELL_STATES.HIDDEN,
        neighborMines: 0,
        x,
        y
      };
    }
  }
  
  // Place mines randomly
  let placedMines = 0;
  while (placedMines < mines) {
    const x = Math.floor(Math.random() * width);
    const y = Math.floor(Math.random() * height);
    
    if (!board[y][x].isMine) {
      board[y][x].isMine = true;
      placedMines++;
      
      // Update neighbor counts
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && !board[ny][nx].isMine) {
            board[ny][nx].neighborMines++;
          }
        }
      }
    }
  }
  
  return board;
}

// Reveal a cell and its neighbors if it has no adjacent mines
export function revealCell(board, x, y) {
  const height = board.length;
  const width = board[0].length;
  
  if (x < 0 || x >= width || y < 0 || y >= height) return board;
  
  const cell = board[y][x];
  if (cell.state !== CELL_STATES.HIDDEN) return board;
  
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  newBoard[y][x].state = CELL_STATES.REVEALED;
  
  // If cell has no adjacent mines, reveal neighbors
  if (cell.neighborMines === 0 && !cell.isMine) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          if (newBoard[ny][nx].state === CELL_STATES.HIDDEN) {
            const result = revealCell(newBoard, nx, ny);
            for (let i = 0; i < result.length; i++) {
              for (let j = 0; j < result[i].length; j++) {
                newBoard[i][j] = result[i][j];
              }
            }
          }
        }
      }
    }
  }
  
  return newBoard;
}

// Toggle flag on a cell
export function toggleFlag(board, x, y) {
  const newBoard = board.map(row => row.map(cell => ({ ...cell })));
  const cell = newBoard[y][x];
  
  if (cell.state === CELL_STATES.HIDDEN) {
    cell.state = CELL_STATES.FLAGGED;
  } else if (cell.state === CELL_STATES.FLAGGED) {
    cell.state = CELL_STATES.HIDDEN;
  }
  
  return newBoard;
}

// Check if game is won
export function checkWin(board) {
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      const cell = board[y][x];
      if (!cell.isMine && cell.state !== CELL_STATES.REVEALED) {
        return false;
      }
    }
  }
  return true;
}

// Count flags used
export function countFlags(board) {
  let count = 0;
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      if (board[y][x].state === CELL_STATES.FLAGGED) {
        count++;
      }
    }
  }
  return count;
}

// Count revealed cells
export function countRevealed(board) {
  let count = 0;
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      if (board[y][x].state === CELL_STATES.REVEALED) {
        count++;
      }
    }
  }
  return count;
}

// Calculate score based on time and difficulty
export function calculateScore(timeSeconds, difficulty, minesCount) {
  const baseScore = 1000;
  const timeBonus = Math.max(0, 300 - timeSeconds);
  const difficultyMultiplier = minesCount / 10;
  
  return Math.round(baseScore + (timeBonus * difficultyMultiplier));
}
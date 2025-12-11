import React, { useState, useEffect, useCallback } from 'react';
import { 
  createBoard, 
  revealCell, 
  toggleFlag, 
  checkWin, 
  countFlags, 
  countRevealed, 
  calculateScore,
  CELL_STATES,
  GAME_STATES 
} from '../utils/minesweeper.js';
import { value } from '../utils/fields.js';

export default function GameBoard({ gameService, leaderboardService, config, onBackToMenu }) {
  const [board, setBoard] = useState([]);
  const [gameState, setGameState] = useState(GAME_STATES.READY);
  const [startTime, setStartTime] = useState(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [flagsUsed, setFlagsUsed] = useState(0);
  const [gameSessionId, setGameSessionId] = useState(null);
  const [firstClick, setFirstClick] = useState(true);

  // Initialize game
  useEffect(() => {
    initializeGame();
  }, [config]);

  // Timer
  useEffect(() => {
    if (gameState === GAME_STATES.PLAYING && startTime) {
      const timer = setInterval(() => {
        setCurrentTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameState, startTime]);

  const initializeGame = async () => {
    try {
      if (config.existingGameId) {
        // Load existing game
        const existingGame = await gameService.getGame(config.existingGameId);
        const savedBoard = JSON.parse(value(existingGame.board_state) || '[]');
        
        if (savedBoard.length > 0) {
          setBoard(savedBoard);
          setGameState(GAME_STATES.PLAYING);
          setStartTime(new Date(value(existingGame.start_time)).getTime());
          setFlagsUsed(parseInt(value(existingGame.flags_used)) || 0);
          setGameSessionId(config.existingGameId);
          setFirstClick(false);
        } else {
          // Create new board if no saved state
          createNewBoard();
        }
      } else {
        // Create new game
        createNewBoard();
      }
    } catch (error) {
      console.error('Failed to initialize game:', error);
      createNewBoard();
    }
  };

  const createNewBoard = () => {
    const newBoard = createBoard(config.width, config.height, config.mines);
    setBoard(newBoard);
    setGameState(GAME_STATES.READY);
    setStartTime(null);
    setCurrentTime(0);
    setFlagsUsed(0);
    setFirstClick(true);
  };

  const saveGameState = useCallback(async (updatedBoard, status = 'in_progress') => {
    try {
      const gameData = {
        board_state: JSON.stringify(updatedBoard),
        game_status: status,
        flags_used: countFlags(updatedBoard).toString(),
        cells_revealed: countRevealed(updatedBoard).toString(),
        is_active: status === 'in_progress'
      };

      if (status !== 'in_progress') {
        gameData.end_time = new Date().toISOString();
      }

      if (gameSessionId) {
        await gameService.updateGame(gameSessionId, gameData);
      } else {
        // Create new game session
        const newGameData = {
          player_name: config.playerName,
          difficulty: config.difficulty,
          board_width: config.width.toString(),
          board_height: config.height.toString(),
          mines_count: config.mines.toString(),
          start_time: startTime ? new Date(startTime).toISOString() : new Date().toISOString(),
          ...gameData
        };
        
        const result = await gameService.createGame(newGameData);
        setGameSessionId(value(result.sys_id));
      }
    } catch (error) {
      console.error('Failed to save game state:', error);
    }
  }, [gameSessionId, gameService, config, startTime]);

  const handleCellClick = async (x, y) => {
    if (gameState === GAME_STATES.WON || gameState === GAME_STATES.LOST) return;
    
    const cell = board[y][x];
    if (cell.state !== CELL_STATES.HIDDEN) return;

    // Start game on first click
    if (firstClick) {
      setGameState(GAME_STATES.PLAYING);
      const now = Date.now();
      setStartTime(now);
      setFirstClick(false);
    }

    // Reveal cell
    const newBoard = revealCell(board, x, y);
    setBoard(newBoard);

    // Check if clicked on mine
    if (cell.isMine) {
      setGameState(GAME_STATES.LOST);
      await saveGameState(newBoard, 'lost');
      return;
    }

    // Check win condition
    if (checkWin(newBoard)) {
      setGameState(GAME_STATES.WON);
      await saveGameState(newBoard, 'won');
      await addToLeaderboard(newBoard);
    } else {
      await saveGameState(newBoard);
    }
  };

  const handleCellRightClick = async (e, x, y) => {
    e.preventDefault();
    if (gameState === GAME_STATES.WON || gameState === GAME_STATES.LOST) return;

    const newBoard = toggleFlag(board, x, y);
    setBoard(newBoard);
    setFlagsUsed(countFlags(newBoard));
    
    if (gameState === GAME_STATES.PLAYING) {
      await saveGameState(newBoard);
    }
  };

  const addToLeaderboard = async (finalBoard) => {
    try {
      const timeInSeconds = Math.floor((Date.now() - startTime) / 1000);
      const score = calculateScore(timeInSeconds, config.difficulty, config.mines);

      const scoreData = {
        player_name: config.playerName,
        difficulty: config.difficulty,
        time_seconds: timeInSeconds.toString(),
        mines_count: config.mines.toString(),
        board_width: config.width.toString(),
        board_height: config.height.toString(),
        score: score.toString(),
        completed_date: new Date().toISOString()
      };

      await leaderboardService.addScore(scoreData);
    } catch (error) {
      console.error('Failed to add score to leaderboard:', error);
    }
  };

  const getCellDisplay = (cell) => {
    if (cell.state === CELL_STATES.FLAGGED) return '🚩';
    if (cell.state === CELL_STATES.HIDDEN) return '';
    if (cell.isMine) return '💣';
    if (cell.neighborMines === 0) return '';
    return cell.neighborMines.toString();
  };

  const getCellClass = (cell) => {
    let className = 'cell';
    
    if (cell.state === CELL_STATES.HIDDEN) {
      className += ' cell-hidden';
    } else if (cell.state === CELL_STATES.REVEALED) {
      className += ' cell-revealed';
      if (cell.isMine) {
        className += ' cell-mine';
      } else if (cell.neighborMines > 0) {
        className += ` cell-number cell-${cell.neighborMines}`;
      }
    } else if (cell.state === CELL_STATES.FLAGGED) {
      className += ' cell-flagged';
    }
    
    return className;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getGameStatusMessage = () => {
    switch (gameState) {
      case GAME_STATES.WON:
        return `🎉 Congratulations! You won in ${formatTime(currentTime)}!`;
      case GAME_STATES.LOST:
        return '💥 Game Over! You hit a mine!';
      case GAME_STATES.PLAYING:
        return 'Good luck! Click to reveal, right-click to flag.';
      default:
        return 'Click any cell to start the game!';
    }
  };

  return (
    <div className="game-board-container">
      <div className="game-header">
        <button className="back-btn" onClick={onBackToMenu}>
          ← Back to Menu
        </button>
        
        <div className="game-info">
          <div className="info-item">
            <span className="info-label">Player:</span>
            <span className="info-value">{config.playerName}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Difficulty:</span>
            <span className="info-value">{config.difficulty}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Time:</span>
            <span className="info-value">{formatTime(currentTime)}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Mines:</span>
            <span className="info-value">{config.mines - flagsUsed}</span>
          </div>
        </div>
      </div>

      <div className="game-status">
        {getGameStatusMessage()}
      </div>

      <div 
        className="game-board"
        style={{
          gridTemplateColumns: `repeat(${config.width}, 1fr)`,
          maxWidth: `${config.width * 30}px`
        }}
      >
        {board.map((row, y) =>
          row.map((cell, x) => (
            <button
              key={`${x}-${y}`}
              className={getCellClass(cell)}
              onClick={() => handleCellClick(x, y)}
              onContextMenu={(e) => handleCellRightClick(e, x, y)}
              disabled={gameState === GAME_STATES.WON || gameState === GAME_STATES.LOST}
            >
              {getCellDisplay(cell)}
            </button>
          ))
        )}
      </div>

      {(gameState === GAME_STATES.WON || gameState === GAME_STATES.LOST) && (
        <div className="game-actions">
          <button className="new-game-btn" onClick={createNewBoard}>
            New Game
          </button>
        </div>
      )}
    </div>
  );
}
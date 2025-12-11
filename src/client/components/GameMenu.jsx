import React, { useState, useEffect } from 'react';
import { DIFFICULTIES } from '../utils/minesweeper.js';
import { value } from '../utils/fields.js';

export default function GameMenu({ gameService, onStartGame }) {
  const [selectedDifficulty, setSelectedDifficulty] = useState('beginner');
  const [playerName, setPlayerName] = useState('');
  const [customConfig, setCustomConfig] = useState({
    width: 16,
    height: 16,
    mines: 40
  });
  const [savedGames, setSavedGames] = useState([]);

  useEffect(() => {
    if (playerName) {
      loadSavedGames();
    }
  }, [playerName]);

  const loadSavedGames = async () => {
    try {
      const games = await gameService.getActiveGames(playerName);
      setSavedGames(games);
    } catch (error) {
      console.error('Failed to load saved games:', error);
    }
  };

  const handleStartGame = () => {
    if (!playerName.trim()) {
      alert('Please enter your name to start playing!');
      return;
    }

    let config;
    if (selectedDifficulty === 'custom') {
      config = {
        playerName: playerName.trim(),
        difficulty: 'custom',
        width: customConfig.width,
        height: customConfig.height,
        mines: customConfig.mines
      };
    } else {
      const diffConfig = DIFFICULTIES[selectedDifficulty];
      config = {
        playerName: playerName.trim(),
        difficulty: selectedDifficulty,
        width: diffConfig.width,
        height: diffConfig.height,
        mines: diffConfig.mines
      };
    }

    onStartGame(config);
  };

  const handleContinueGame = (game) => {
    const config = {
      playerName: playerName,
      difficulty: value(game.difficulty),
      width: parseInt(value(game.board_width)),
      height: parseInt(value(game.board_height)),
      mines: parseInt(value(game.mines_count)),
      existingGameId: value(game.sys_id),
      boardState: value(game.board_state)
    };
    onStartGame(config);
  };

  const handleDeleteGame = async (gameId) => {
    try {
      await gameService.deleteGame(gameId);
      loadSavedGames();
    } catch (error) {
      console.error('Failed to delete game:', error);
    }
  };

  return (
    <div className="game-menu">
      <div className="menu-section">
        <h2>Player Information</h2>
        <div className="form-group">
          <label htmlFor="playerName">Your Name:</label>
          <input
            id="playerName"
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Enter your name..."
            maxLength="100"
          />
        </div>
      </div>

      {savedGames.length > 0 && (
        <div className="menu-section">
          <h2>Continue Saved Games</h2>
          <div className="saved-games">
            {savedGames.map(game => (
              <div key={value(game.sys_id)} className="saved-game">
                <div className="saved-game-info">
                  <strong>{value(game.difficulty)}</strong>
                  <span>Started: {new Date(value(game.start_time)).toLocaleDateString()}</span>
                </div>
                <div className="saved-game-actions">
                  <button onClick={() => handleContinueGame(game)} className="continue-btn">
                    Continue
                  </button>
                  <button 
                    onClick={() => handleDeleteGame(value(game.sys_id))} 
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="menu-section">
        <h2>Start New Game</h2>
        <div className="difficulty-buttons">
          {Object.entries(DIFFICULTIES).map(([key, config]) => (
            <button
              key={key}
              className={`difficulty-btn ${selectedDifficulty === key ? 'selected' : ''}`}
              onClick={() => setSelectedDifficulty(key)}
            >
              <div className="difficulty-name">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
              <div className="difficulty-desc">
                {config.width}×{config.height}, {config.mines} mines
              </div>
            </button>
          ))}
          
          <button
            className={`difficulty-btn ${selectedDifficulty === 'custom' ? 'selected' : ''}`}
            onClick={() => setSelectedDifficulty('custom')}
          >
            <div className="difficulty-name">Custom</div>
            <div className="difficulty-desc">Choose your own settings</div>
          </button>
        </div>

        {selectedDifficulty === 'custom' && (
          <div className="custom-config">
            <div className="form-group">
              <label htmlFor="width">Width:</label>
              <input
                id="width"
                type="number"
                min="9"
                max="30"
                value={customConfig.width}
                onChange={(e) => setCustomConfig(prev => ({ ...prev, width: parseInt(e.target.value) }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="height">Height:</label>
              <input
                id="height"
                type="number"
                min="9"
                max="24"
                value={customConfig.height}
                onChange={(e) => setCustomConfig(prev => ({ ...prev, height: parseInt(e.target.value) }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="mines">Mines:</label>
              <input
                id="mines"
                type="number"
                min="10"
                max={Math.floor(customConfig.width * customConfig.height * 0.2)}
                value={customConfig.mines}
                onChange={(e) => setCustomConfig(prev => ({ ...prev, mines: parseInt(e.target.value) }))}
              />
            </div>
          </div>
        )}

        <button 
          className="start-btn"
          onClick={handleStartGame}
          disabled={!playerName.trim()}
        >
          Start New Game
        </button>
      </div>
    </div>
  );
}
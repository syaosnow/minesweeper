import React, { useState, useEffect } from 'react';
import { GameService } from './services/GameService.js';
import { LeaderboardService } from './services/LeaderboardService.js';
import GameBoard from './components/GameBoard.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import GameMenu from './components/GameMenu.jsx';
import './app.css';

export default function App() {
  const [currentView, setCurrentView] = useState('menu');
  const [gameService] = useState(() => new GameService());
  const [leaderboardService] = useState(() => new LeaderboardService());
  const [gameConfig, setGameConfig] = useState(null);
  const [playerName, setPlayerName] = useState('');

  // Handle hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'menu';
      setCurrentView(hash);
    };
    
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (view) => {
    window.location.hash = view;
  };

  const startNewGame = (config) => {
    setGameConfig(config);
    setPlayerName(config.playerName);
    navigate('game');
  };

  const renderNav = () => (
    <nav className="main-nav">
      <h1 className="app-title">💣 Minesweeper</h1>
      <div className="nav-buttons">
        <button 
          className={currentView === 'menu' ? 'active' : ''} 
          onClick={() => navigate('menu')}
        >
          New Game
        </button>
        <button 
          className={currentView === 'leaderboard' ? 'active' : ''} 
          onClick={() => navigate('leaderboard')}
        >
          Leaderboard
        </button>
      </div>
    </nav>
  );

  const renderView = () => {
    switch(currentView) {
      case 'game':
        return (
          <GameBoard
            gameService={gameService}
            leaderboardService={leaderboardService}
            config={gameConfig}
            onBackToMenu={() => navigate('menu')}
          />
        );
      case 'leaderboard':
        return (
          <Leaderboard
            leaderboardService={leaderboardService}
          />
        );
      default:
        return (
          <GameMenu
            gameService={gameService}
            onStartGame={startNewGame}
          />
        );
    }
  };

  return (
    <div className="minesweeper-app">
      {renderNav()}
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}
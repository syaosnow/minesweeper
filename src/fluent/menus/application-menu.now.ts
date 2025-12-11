import '@servicenow/sdk/global';
import { ApplicationMenu, Record } from '@servicenow/sdk/core';

// Create application menu category
export const minesweeperCategory = Record({
  $id: Now.ID['minesweeper-category'],
  table: 'sys_app_category',
  data: {
    name: 'minesweeper_games',
    style: 'border-color: #667eea; background-color: #f0f4ff;',
  }
});

// Create main application menu
export const minesweeperAppMenu = ApplicationMenu({
  $id: Now.ID['minesweeper-app-menu'],
  title: 'Minesweeper',
  hint: 'Classic Minesweeper game with leaderboards',
  description: 'Play the classic Minesweeper game and compete on the leaderboards',
  category: minesweeperCategory,
  active: true,
  order: 100
});

// Game UI Page module
export const minesweeperGameModule = Record({
  $id: Now.ID['minesweeper-game-module'],
  table: 'sys_app_module',
  data: {
    title: 'Play Minesweeper',
    application: minesweeperAppMenu.$id,
    link_type: 'DIRECT',
    query: 'x_snc_minesweefdcl_minesweeper.do',
    hint: 'Play the Minesweeper game',
    description: 'Interactive Minesweeper game with multiple difficulty levels',
    active: true,
    order: 100,
  },
});

// Leaderboard table module
export const leaderboardModule = Record({
  $id: Now.ID['leaderboard-module'],
  table: 'sys_app_module',
  data: {
    title: 'Leaderboard',
    application: minesweeperAppMenu.$id,
    link_type: 'LIST',
    name: 'x_snc_minesweefdcl_leaderboard',
    hint: 'View high scores and leaderboard',
    description: 'Top scores and statistics for all players',
    active: true,
    order: 200,
  },
});

// Game Sessions table module
export const gameSessionsModule = Record({
  $id: Now.ID['game-sessions-module'],
  table: 'sys_app_module',
  data: {
    title: 'Game Sessions',
    application: minesweeperAppMenu.$id,
    link_type: 'LIST',
    name: 'x_snc_minesweefdcl_game_session',
    hint: 'View and manage game sessions',
    description: 'Ongoing and completed game sessions',
    active: true,
    order: 300,
  },
});
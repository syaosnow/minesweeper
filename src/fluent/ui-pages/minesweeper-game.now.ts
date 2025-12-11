import '@servicenow/sdk/global';
import { UiPage } from '@servicenow/sdk/core';
import minesweeperPage from '../../client/index.html';

export const minesweeper_game_page = UiPage({
  $id: Now.ID['minesweeper-game-page'],
  endpoint: 'x_snc_minesweefdcl_minesweeper.do',
  html: minesweeperPage,
  direct: true
});
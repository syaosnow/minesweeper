// Service class for managing minesweeper game sessions
export class GameService {
  constructor() {
    this.tableName = 'x_snc_minesweefdcl_game_session';
  }

  async createGame(gameData) {
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_display_value=all`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      },
      body: JSON.stringify(gameData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to create game session');
    }
    
    const result = await response.json();
    return result.result;
  }

  async updateGame(sysId, gameData) {
    const response = await fetch(`/api/now/table/${this.tableName}/${sysId}?sysparm_display_value=all`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      },
      body: JSON.stringify(gameData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to update game session');
    }
    
    const result = await response.json();
    return result.result;
  }

  async getGame(sysId) {
    const response = await fetch(`/api/now/table/${this.tableName}/${sysId}?sysparm_display_value=all`, {
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to get game session');
    }
    
    const result = await response.json();
    return result.result;
  }

  async getActiveGames(playerName) {
    const encodedQuery = `player_name=${playerName}^is_active=true^game_status=in_progress`;
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_query=${encodedQuery}&sysparm_display_value=all`, {
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to get active games');
    }
    
    const result = await response.json();
    return result.result || [];
  }

  async deleteGame(sysId) {
    const response = await fetch(`/api/now/table/${this.tableName}/${sysId}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    return response.ok;
  }
}
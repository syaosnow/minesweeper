// Service class for managing minesweeper leaderboard
export class LeaderboardService {
  constructor() {
    this.tableName = 'x_snc_minesweefdcl_leaderboard';
  }

  async addScore(scoreData) {
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_display_value=all`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      },
      body: JSON.stringify(scoreData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add score to leaderboard');
    }
    
    const result = await response.json();
    return result.result;
  }

  async getLeaderboard(difficulty = null, limit = 10) {
    let query = 'ORDERBYDESCscore^ORDERBYtime_seconds';
    if (difficulty) {
      query = `difficulty=${difficulty}^${query}`;
    }
    
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_query=${query}&sysparm_limit=${limit}&sysparm_display_value=all`, {
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to get leaderboard');
    }
    
    const result = await response.json();
    return result.result || [];
  }

  async getPlayerStats(playerName) {
    const encodedQuery = `player_name=${playerName}`;
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_query=${encodedQuery}&sysparm_display_value=all`, {
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to get player stats');
    }
    
    const result = await response.json();
    return result.result || [];
  }

  async getTopScores() {
    const response = await fetch(`/api/now/table/${this.tableName}?sysparm_query=ORDERBYDESCscore&sysparm_limit=5&sysparm_display_value=all`, {
      headers: {
        'Accept': 'application/json',
        'X-UserToken': window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to get top scores');
    }
    
    const result = await response.json();
    return result.result || [];
  }
}
import React, { useState, useEffect } from 'react';
import { display, value } from '../utils/fields.js';

export default function Leaderboard({ leaderboardService }) {
  const [scores, setScores] = useState([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, [selectedDifficulty]);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const difficulty = selectedDifficulty === 'all' ? null : selectedDifficulty;
      const leaderboardData = await leaderboardService.getLeaderboard(difficulty, 20);
      setScores(leaderboardData);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
      setScores([]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDifficultyDisplayName = (difficulty) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  const getRankClass = (index) => {
    if (index === 0) return 'rank-1';
    if (index === 1) return 'rank-2';
    if (index === 2) return 'rank-3';
    return '';
  };

  const difficulties = ['all', 'beginner', 'intermediate', 'expert', 'custom'];

  if (loading) {
    return (
      <div className="leaderboard">
        <h2>🏆 Leaderboard</h2>
        <div className="loading">Loading scores...</div>
      </div>
    );
  }

  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      
      <div className="difficulty-filter">
        {difficulties.map(difficulty => (
          <button
            key={difficulty}
            className={`filter-btn ${selectedDifficulty === difficulty ? 'active' : ''}`}
            onClick={() => setSelectedDifficulty(difficulty)}
          >
            {difficulty === 'all' ? 'All Difficulties' : getDifficultyDisplayName(difficulty)}
          </button>
        ))}
      </div>

      {scores.length === 0 ? (
        <div className="no-scores">
          No scores found for the selected difficulty level.
          <br />
          Play some games to see your scores here!
        </div>
      ) : (
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>Difficulty</th>
              <th>Time</th>
              <th>Score</th>
              <th>Board Size</th>
              <th>Mines</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((score, index) => (
              <tr key={value(score.sys_id)}>
                <td className={`rank-cell ${getRankClass(index)}`}>
                  #{index + 1}
                </td>
                <td className="player-name">
                  {display(score.player_name)}
                </td>
                <td className="difficulty">
                  {getDifficultyDisplayName(display(score.difficulty))}
                </td>
                <td className="time">
                  {formatTime(parseInt(display(score.time_seconds)))}
                </td>
                <td className="score">
                  {Math.round(parseFloat(display(score.score)) || 0).toLocaleString()}
                </td>
                <td className="board-size">
                  {display(score.board_width)}×{display(score.board_height)}
                </td>
                <td className="mines">
                  {display(score.mines_count)}
                </td>
                <td className="date">
                  {formatDate(display(score.completed_date))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="leaderboard-info">
        <p>
          <strong>Scoring:</strong> Points are awarded based on completion time and difficulty. 
          Faster completion and higher difficulty levels result in better scores.
        </p>
      </div>
    </div>
  );
}
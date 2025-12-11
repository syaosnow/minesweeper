import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, DateTimeColumn, DecimalColumn } from '@servicenow/sdk/core'

// Minesweeper Leaderboard table
export const x_snc_minesweefdcl_leaderboard = Table({
  name: 'x_snc_minesweefdcl_leaderboard',
  label: 'Minesweeper Leaderboard',
  schema: {
    player_name: StringColumn({ 
      label: 'Player Name', 
      maxLength: 100,
      mandatory: true
    }),
    difficulty: StringColumn({
      label: 'Difficulty',
      choices: {
        beginner: { label: 'Beginner (9x9, 10 mines)', sequence: 0 },
        intermediate: { label: 'Intermediate (16x16, 40 mines)', sequence: 1 },
        expert: { label: 'Expert (30x16, 99 mines)', sequence: 2 }
      },
      dropdown: 'dropdown_with_none',
      mandatory: true
    }),
    time_seconds: IntegerColumn({ 
      label: 'Time (seconds)', 
      mandatory: true 
    }),
    mines_count: IntegerColumn({ 
      label: 'Total Mines', 
      mandatory: true 
    }),
    board_width: IntegerColumn({ 
      label: 'Board Width', 
      mandatory: true 
    }),
    board_height: IntegerColumn({ 
      label: 'Board Height', 
      mandatory: true 
    }),
    score: DecimalColumn({ 
      label: 'Score' 
    }),
    completed_date: DateTimeColumn({ 
      label: 'Completed Date',
      mandatory: true
    })
  },
  accessible_from: 'public',
  actions: ['create', 'read', 'update', 'delete'],
  display: 'player_name'
})
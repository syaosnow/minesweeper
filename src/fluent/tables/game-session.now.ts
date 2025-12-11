import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, DateTimeColumn, ScriptColumn, BooleanColumn } from '@servicenow/sdk/core'

// Minesweeper Game Sessions table
export const x_snc_minesweefdcl_game_session = Table({
  name: 'x_snc_minesweefdcl_game_session',
  label: 'Minesweeper Game Session',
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
        expert: { label: 'Expert (30x16, 99 mines)', sequence: 2 },
        custom: { label: 'Custom', sequence: 3 }
      },
      dropdown: 'dropdown_with_none',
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
    mines_count: IntegerColumn({ 
      label: 'Total Mines', 
      mandatory: true 
    }),
    board_state: ScriptColumn({ 
      label: 'Board State (JSON)',
      maxLength: 8000
    }),
    game_status: StringColumn({
      label: 'Game Status',
      choices: {
        in_progress: { label: 'In Progress', sequence: 0 },
        won: { label: 'Won', sequence: 1 },
        lost: { label: 'Lost', sequence: 2 },
        abandoned: { label: 'Abandoned', sequence: 3 }
      },
      dropdown: 'dropdown_with_none',
      default: 'in_progress'
    }),
    start_time: DateTimeColumn({ 
      label: 'Start Time',
      mandatory: true
    }),
    end_time: DateTimeColumn({ 
      label: 'End Time' 
    }),
    flags_used: IntegerColumn({ 
      label: 'Flags Used',
      default: '0'
    }),
    cells_revealed: IntegerColumn({ 
      label: 'Cells Revealed',
      default: '0'
    }),
    is_active: BooleanColumn({
      label: 'Is Active Game',
      default: true
    })
  },
  accessible_from: 'public',
  actions: ['create', 'read', 'update', 'delete'],
  display: 'player_name'
})
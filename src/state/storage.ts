import type { BoardState } from '../types';
import { defaultBoard } from './boardReducer';

// The "v1" suffix lets you change the data shape later without breaking old saves.
const STORAGE_KEY = 'kanban-board:v1';

export function loadBoard(): BoardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultBoard;

    const parsed = JSON.parse(raw) as BoardState;

    // Basic sanity check so corrupted data doesn't crash the app
    if (!parsed || typeof parsed.tasks !== 'object' || !Array.isArray(parsed.columns)) {
      return defaultBoard;
    }
    return parsed;
  } catch {
    return defaultBoard;
  }
}

export function saveBoard(board: BoardState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch (err) {
    // Storage can be full or blocked (e.g., private browsing)
    console.warn('Could not save board', err);
  }
}

import { useEffect, useReducer } from 'react';
import { boardReducer } from './boardReducer';
import { loadBoard, saveBoard } from './storage';

export function useBoard() {
  // Third argument is a lazy initializer: it runs once on first render
  const [board, dispatch] = useReducer(boardReducer, undefined, loadBoard);

  // Save every time the board changes
  useEffect(() => {
    saveBoard(board);
  }, [board]);

  return { board, dispatch };
}

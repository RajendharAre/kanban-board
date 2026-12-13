import { useBoard } from '../state/useBoard';
import { Column } from './Column';

export function Board() {
  const { board, dispatch } = useBoard();
  const totalTasks = Object.keys(board.tasks).length;

  return (
    <div className="board">
      {totalTasks === 0 && (
        <div className="board-empty">
          <h2>Your board is empty</h2>
          <p>Add a task to any column to get started.</p>
        </div>
      )}

      <div className="columns">
        {board.columns.map(column => (
          <Column
            key={column.id}
            column={column}
            tasks={board.tasks}
            dispatch={dispatch}
          />
        ))}
      </div>
    </div>
  );
}

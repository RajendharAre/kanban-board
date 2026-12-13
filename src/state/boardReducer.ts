import type { BoardState } from '../types';

export const defaultBoard: BoardState = {
  tasks: {},
  columns: [
    { id: 'todo', title: 'To Do', taskIds: [] },
    { id: 'in-progress', title: 'In Progress', taskIds: [] },
    { id: 'done', title: 'Done', taskIds: [] },
  ],
};

export type BoardAction =
  | { type: 'ADD_TASK'; columnId: string; taskId: string; title: string }
  | { type: 'DELETE_TASK'; taskId: string }
  | {
      type: 'MOVE_TASK';
      taskId: string;
      toColumnId: string;
      beforeTaskId: string | null; // null = drop at the end of the column
    };

export function boardReducer(state: BoardState, action: BoardAction): BoardState {
  switch (action.type) {
    case 'ADD_TASK': {
      return {
        tasks: {
          ...state.tasks,
          [action.taskId]: { id: action.taskId, title: action.title },
        },
        columns: state.columns.map(col =>
          col.id === action.columnId
            ? { ...col, taskIds: [...col.taskIds, action.taskId] }
            : col
        ),
      };
    }

    case 'DELETE_TASK': {
      const tasks = { ...state.tasks };
      delete tasks[action.taskId];
      return {
        tasks,
        columns: state.columns.map(col => ({
          ...col,
          taskIds: col.taskIds.filter(id => id !== action.taskId),
        })),
      };
    }

    case 'MOVE_TASK': {
      const { taskId, toColumnId, beforeTaskId } = action;
      if (taskId === beforeTaskId) return state; // dropped on itself

      // Step 1: remove the task from wherever it currently is
      const withoutTask = state.columns.map(col => ({
        ...col,
        taskIds: col.taskIds.filter(id => id !== taskId),
      }));

      // Step 2: insert it into the target column
      const columns = withoutTask.map(col => {
        if (col.id !== toColumnId) return col;

        const ids = [...col.taskIds];
        const index = beforeTaskId ? ids.indexOf(beforeTaskId) : -1;
        if (index === -1) {
          ids.push(taskId);
        } else {
          ids.splice(index, 0, taskId);
        }
        return { ...col, taskIds: ids };
      });

      return { ...state, columns };
    }

    default:
      return state;
  }
}

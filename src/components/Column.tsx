import { useState, type Dispatch, type DragEvent } from 'react';
import type { ColumnData, Task } from '../types';
import type { BoardAction } from '../state/boardReducer';
import { AddTaskForm } from './AddTaskForm';
import { TaskCard } from './TaskCard';

interface ColumnProps {
  column: ColumnData;
  tasks: Record<string, Task>;
  dispatch: Dispatch<BoardAction>;
}

export function Column({ column, tasks, dispatch }: ColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  // Turn the list of IDs into the actual task objects
  const columnTasks = column.taskIds.map(id => tasks[id]).filter(Boolean);

  const moveHere = (taskId: string, beforeTaskId: string | null) => {
    dispatch({ type: 'MOVE_TASK', taskId, toColumnId: column.id, beforeTaskId });
  };

  const handleDragOver = (e: DragEvent<HTMLElement>) => {
    e.preventDefault(); // required to allow dropping
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLElement>) => {
    // Ignore leave events fired when moving into a child element
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsDragOver(false);
    }
  };

  // Dropped on the empty space of the column: add to the end
  const handleDrop = (e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) moveHere(taskId, null);
  };

  // Dropped on a specific card: insert before that card
  const handleCardDrop = (e: DragEvent<HTMLElement>, targetTaskId: string) => {
    e.preventDefault();
    e.stopPropagation(); // stop the column's handleDrop from also running
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId && taskId !== targetTaskId) moveHere(taskId, targetTaskId);
  };

  return (
    <section
      className={`column${isDragOver ? ' drag-over' : ''}`}
      aria-label={`${column.title}, ${columnTasks.length} tasks`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <header className="column-header">
        <h2>{column.title}</h2>
        <span className="count">{columnTasks.length}</span>
      </header>

      <AddTaskForm
        onAdd={title =>
          dispatch({
            type: 'ADD_TASK',
            columnId: column.id,
            taskId: crypto.randomUUID(),
            title,
          })
        }
      />

      <div className="card-list">
        {columnTasks.length === 0 ? (
          <p className="column-empty">No tasks yet. Drop one here or add a new one.</p>
        ) : (
          columnTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={taskId => dispatch({ type: 'DELETE_TASK', taskId })}
              onDropOn={handleCardDrop}
            />
          ))
        )}
      </div>
    </section>
  );
}

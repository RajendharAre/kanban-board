import type { DragEvent } from 'react';
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onDelete: (taskId: string) => void;
  onDropOn: (e: DragEvent<HTMLElement>, targetTaskId: string) => void;
}

export function TaskCard({ task, onDelete, onDropOn }: TaskCardProps) {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={e => {
        e.dataTransfer.setData('text/plain', task.id);
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragOver={e => e.preventDefault()}
      onDrop={e => onDropOn(e, task.id)}
    >
      <p className="task-title">{task.title}</p>
      <button
        className="delete-btn"
        aria-label={`Delete ${task.title}`}
        onClick={() => onDelete(task.id)}
      >
        ×
      </button>
    </article>
  );
}

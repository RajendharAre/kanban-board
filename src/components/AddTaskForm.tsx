import { useState, type FormEvent, type KeyboardEvent } from 'react';

const MAX_TITLE_LENGTH = 120;

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');

  const close = () => {
    setTitle('');
    setIsOpen(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return;

    onAdd(clean);
    setTitle(''); // keep the form open for quick entry
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') close();
  };

  if (!isOpen) {
    return (
      <button type="button" className="add-btn" onClick={() => setIsOpen(true)}>
        + Add task
      </button>
    );
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        autoFocus
        aria-label="New task title"
        placeholder="What needs to be done?"
        maxLength={MAX_TITLE_LENGTH}
        value={title}
        onChange={e => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className="form-actions">
        <button type="submit" className="primary-btn" disabled={!title.trim()}>
          Add
        </button>
        <button type="button" className="ghost-btn" onClick={close}>
          Cancel
        </button>
      </div>
    </form>
  );
}

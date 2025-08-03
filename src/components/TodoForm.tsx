import React, { useState } from 'react';
import { CreateTodoDto, TodoPriority } from '../types/todo';

interface TodoFormProps {
  onSubmit: (todo: CreateTodoDto) => Promise<boolean>;
}

const TodoForm: React.FC<TodoFormProps> = ({ onSubmit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TodoPriority>(TodoPriority.Medium);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setError(null);

    const success = await onSubmit({ title, description, priority });
    if (success) {
      setTitle('');
      setDescription('');
      setPriority(TodoPriority.Medium);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      {error && <p className="error-message">{error}</p>}
      <input
        type="text"
        placeholder="Enter new todo title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Enter description (optional)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="form-controls">
        <select
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value) as TodoPriority)}
        >
          <option value={TodoPriority.Low}>Low</option>
          <option value={TodoPriority.Medium}>Medium</option>
          <option value={TodoPriority.High}>High</option>
        </select>
        <button type="submit">Add Todo</button>
      </div>
    </form>
  );
};

export default TodoForm;

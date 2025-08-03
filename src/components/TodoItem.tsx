import React, { useState } from 'react';
import { TodoItem, TodoPriority, UpdateTodoDto } from '../types/todo';

interface TodoItemProps {
  todo: TodoItem;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, updateDto: UpdateTodoDto) => Promise<boolean>;
}

const TodoItemComponent: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);

  const handleUpdate = async () => {
    if (!editTitle.trim()) return;
    const success = await onUpdate(todo.id, {
      title: editTitle,
      description: editDescription,
      priority: editPriority,
    });
    if (success) {
      setIsEditing(false);
    }
  };

  const priorityText = {
    [TodoPriority.Low]: 'Low',
    [TodoPriority.Medium]: 'Medium',
    [TodoPriority.High]: 'High',
  };

  return (
    <li className={`todo-item ${todo.isCompleted ? 'completed' : ''} priority-${priorityText[todo.priority].toLowerCase()}`}>
      {isEditing ? (
        <div className="edit-view">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(Number(e.target.value) as TodoPriority)}
          >
            <option value={TodoPriority.Low}>Low</option>
            <option value={TodoPriority.Medium}>Medium</option>
            <option value={TodoPriority.High}>High</option>
          </select>
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <div className="view">
          <div className="todo-content">
            <input
              type="checkbox"
              checked={todo.isCompleted}
              onChange={() => onToggle(todo.id)}
            />
            <span className="todo-title">{todo.title}</span>
            {todo.description && <p className="todo-description">{todo.description}</p>}
          </div>
          <div className="todo-actions">
            <span className="priority-label">{priorityText[todo.priority]}</span>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDelete(todo.id)}>Delete</button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItemComponent;

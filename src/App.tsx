import React from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { useTodos } from './hooks/useTodos';
import './App.css';

const App: React.FC = () => {
  const {
    todos,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoCompletion,
    clearError,
  } = useTodos();

  return (
    <div className="app-container">
      <header>
        <h1>Todo App</h1>
      </header>
      <main>
        <TodoForm onSubmit={createTodo} />
        {error && (
          <div className="error-notification">
            <p>{error}</p>
            <button onClick={clearError}>Close</button>
          </div>
        )}
        {loading ? (
          <p>Loading todos...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={toggleTodoCompletion}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        )}
      </main>
      <footer>
        <p>Built with React and C#</p>
      </footer>
    </div>
  );
};

export default App;


import { useState, useEffect, useCallback } from 'react';
import { TodoItem, CreateTodoDto, UpdateTodoDto } from '../types/todo';
import { todoApi } from '../services/todoApi';

export const useTodos = () => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTodos = await todoApi.getAllTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError('Failed to fetch todos. Please try again.');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Create new todo
  const createTodo = useCallback(async (createTodoDto: CreateTodoDto): Promise<boolean> => {
    try {
      setError(null);
      const newTodo = await todoApi.createTodo(createTodoDto);
      setTodos(prevTodos => [newTodo, ...prevTodos]);
      return true;
    } catch (err) {
      setError('Failed to create todo. Please try again.');
      console.error('Error creating todo:', err);
      return false;
    }
  }, []);

  // Update todo
  const updateTodo = useCallback(async (id: number, updateTodoDto: UpdateTodoDto): Promise<boolean> => {
    try {
      setError(null);
      const updatedTodo = await todoApi.updateTodo(id, updateTodoDto);
      setTodos(prevTodos =>
        prevTodos.map(todo => (todo.id === id ? updatedTodo : todo))
      );
      return true;
    } catch (err) {
      setError('Failed to update todo. Please try again.');
      console.error('Error updating todo:', err);
      return false;
    }
  }, []);

  // Delete todo
  const deleteTodo = useCallback(async (id: number): Promise<boolean> => {
    try {
      setError(null);
      await todoApi.deleteTodo(id);
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
      return true;
    } catch (err) {
      setError('Failed to delete todo. Please try again.');
      console.error('Error deleting todo:', err);
      return false;
    }
  }, []);

  // Toggle todo completion
  const toggleTodoCompletion = useCallback(async (id: number): Promise<boolean> => {
    try {
      setError(null);
      const updatedTodo = await todoApi.toggleTodoCompletion(id);
      setTodos(prevTodos =>
        prevTodos.map(todo => (todo.id === id ? updatedTodo : todo))
      );
      return true;
    } catch (err) {
      setError('Failed to toggle todo completion. Please try again.');
      console.error('Error toggling todo completion:', err);
      return false;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Load todos on component mount
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  return {
    todos,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodoCompletion,
    refreshTodos: fetchTodos,
    clearError,
  };
};

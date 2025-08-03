import axios from 'axios';
import { TodoItem, CreateTodoDto, UpdateTodoDto } from '../types/todo';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'https://localhost:7157/api', // Default .NET Core HTTPS port
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service for Todo operations
export const todoApi = {
  // Get all todos
  getAllTodos: async (): Promise<TodoItem[]> => {
    const response = await api.get<TodoItem[]>('/todos');
    console.log('Fetched todos:', response.data);
    return response.data;
  },

  // Get todo by ID
  getTodoById: async (id: number): Promise<TodoItem> => {
    const response = await api.get<TodoItem>(`/todos/${id}`);
    return response.data;
  },

  // Create new todo
  createTodo: async (createTodoDto: CreateTodoDto): Promise<TodoItem> => {
    const response = await api.post<TodoItem>('/todos', createTodoDto);
    console.log('Created todo:', response.data);
    return response.data;
  },

  // Update todo
  updateTodo: async (id: number, updateTodoDto: UpdateTodoDto): Promise<TodoItem> => {
    const response = await api.put<TodoItem>(`/todos/${id}`, updateTodoDto);
    return response.data;
  },

  // Delete todo
  deleteTodo: async (id: number): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },

  // Toggle todo completion
  toggleTodoCompletion: async (id: number): Promise<TodoItem> => {
    const response = await api.patch<TodoItem>(`/todos/${id}/toggle`);
    return response.data;
  },
};

// Add request interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

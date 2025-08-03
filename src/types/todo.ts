export interface TodoItem {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: string;
  completedAt?: string;
  priority: TodoPriority;
}

export enum TodoPriority {
  Low = 1,
  Medium = 2,
  High = 3
}

export interface CreateTodoDto {
  title: string;
  description?: string;
  priority: TodoPriority;
}

export interface UpdateTodoDto {
  title?: string;
  description?: string;
  isCompleted?: boolean;
  priority?: TodoPriority;
}

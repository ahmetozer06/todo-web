import { Category } from './category';
import { Comment } from './comment';

export interface Todo {
  id: number;
  title: string;
  description?: string;
  isDone: boolean;
  dueDate?: string; // ISO string
  categoryId?: number;
  category?: Category;
  comments?: Comment[];
}

export interface Comment {
  id: number;
  todoId: number;
  author?: string;
  text: string;
  createdAt?: string; // ISO string
}

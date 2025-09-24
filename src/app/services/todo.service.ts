import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Todo } from '../models/todo';
import { Category } from '../models/category';
import { Comment } from '../models/comment';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private base = `${environment.apiUrl}/api`;

  constructor(private http: HttpClient) {}

  // Todos
  getTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(`${this.base}/Todos`);
  }
  createTodo(todo: Partial<Todo>): Observable<Todo> {
    return this.http.post<Todo>(`${this.base}/Todos`, todo);
  }

  // Categories
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/Categories`);
  }

  // Comments / Commits
  getComments(todoId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.base}/Todos/${todoId}/Comments`);
  }
  createComment(comment: Partial<Comment>): Observable<Comment> {
    return this.http.post<Comment>(`${this.base}/Comments`, comment);
  }
}

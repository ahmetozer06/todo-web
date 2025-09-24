import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo';
import { Category } from '../../models/category';
import { Comment } from '../../models/comment';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-todo-manager',
  templateUrl: './todo-manager.component.html',
  styleUrls: ['./todo-manager.component.css']
})
export class TodoManagerComponent implements OnInit, OnDestroy {
  todos: Todo[] = [];
  categories: Category[] = [];
  showNewTodoForm = false;
  todoForm: FormGroup;
  loadingTodos = false;
  addingTodo = false;
  commentInputs: { [todoId: number]: string } = {};
  commentLoading: { [todoId: number]: boolean } = {};

  private destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private svc: TodoService) {
    this.todoForm = this.fb.group({
      title: ['', [Validators.required]],
      description: [''],
      categoryId: [null, [Validators.required]],
      dueDate: ['']
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCategories() {
    this.svc.getCategories().pipe(takeUntil(this.destroy$)).subscribe({
      next: (cats) => (this.categories = cats),
      error: (err) => console.error('Kategori yüklenemedi', err)
    });
  }

  onGetTodos() {
    this.loadingTodos = true;
    this.svc.getTodos().pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.todos = data;
        this.todos.forEach(t => { if (!t.comments) t.comments = []; });
      },
      error: (err) => console.error('Todos error', err),
      complete: () => (this.loadingTodos = false)
    });
  }

  toggleNewTodoForm() {
    this.showNewTodoForm = !this.showNewTodoForm;
    if (this.showNewTodoForm && this.categories.length === 0) {
      this.loadCategories();
    }
  }

  onAddTodo() {
    if (this.todoForm.invalid) {
      // Angular v7'de markAllAsTouched yok, tüm kontrolleri elle işaretle
      Object.values(this.todoForm.controls).forEach(control => {
        control.markAsTouched();
        // Eğer nested formGroup varsa derin işaretleme isterseniz,
        // kontrolün 'controls' propertysi olup olmadığına bakıp rekürsif işleyebilirsiniz.
      });
      return;
    }
    this.addingTodo = true;
    const payload = {
      title: this.todoForm.value.title,
      description: this.todoForm.value.description,
      categoryId: this.todoForm.value.categoryId !== null ? Number(this.todoForm.value.categoryId) : null,
      dueDate: this.todoForm.value.dueDate ? new Date(this.todoForm.value.dueDate).toISOString() : null
    };
    this.svc.createTodo(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (created) => {
        this.todos.unshift(created);
        this.todoForm.reset();
        this.showNewTodoForm = false;
      },
      error: (err) => console.error('Todo ekleme hatası', err),
      complete: () => (this.addingTodo = false)
    });
  }

  loadComments(todo: Todo) {
    if (!todo.id) return;
    this.svc.getComments(todo.id).pipe(takeUntil(this.destroy$)).subscribe({
      next: (cmts) => (todo.comments = cmts),
      error: (err) => console.error('Yorumlar yüklenemedi', err)
    });
  }

  addComment(todo: Todo) {
    // Guard: todo henüz kaydedilmemiş olabilir
    if (todo.id == null) {
      console.warn('Todo henüz kaydedilmedi. Yorum eklemek için önce kaydedin.');
      return;
    }

    const id = todo.id;
    const text = (this.commentInputs[id] || '').trim();
    if (!text) return;

    this.commentLoading[id] = true;
    const payload = { todoId: id, text, author: 'WebUser' };
    this.svc.createComment(payload).pipe(takeUntil(this.destroy$)).subscribe({
      next: (c) => {
        if (!todo.comments) todo.comments = [];
        todo.comments.push(c);
        this.commentInputs[id] = '';
      },
      error: (err) => console.error('Yorum ekleme hatası', err),
      complete: () => { this.commentLoading[id] = false; }
    });
  }
}

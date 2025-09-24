import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<router-outlet></router-outlet><app-todo-manager></app-todo-manager>`,
  styles: []
})
export class AppComponent { }

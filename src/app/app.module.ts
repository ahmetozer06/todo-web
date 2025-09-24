import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { TodoManagerComponent } from './components/todo-manager/todo-manager.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ErrorInterceptor } from './interceptors/error.interceptor'; // eğer eklediyseniz
import { RouterModule, Routes } from '@angular/router';


const routes: Routes = [
  { path: '', component: TodoManagerComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    TodoManagerComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true } // eğer interceptor eklediyseniz
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

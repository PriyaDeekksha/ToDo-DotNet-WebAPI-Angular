import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';   // 👈 add this
import { TodoService } from '../../app/services/todo.service';

interface Todo { id: number; title: string; }

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule, CommonModule],   // 👈 include it here
  template: `
    <div>
      <input [(ngModel)]="newTitle" placeholder="New Item" />
      <button (click)="addTodo()">Add</button>
      <br>
<table border="1" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
    <tr *ngFor="let todo of todos">
      <td>{{ todo.id }}</td>
      <td>{{ todo.title }}</td>
      <td>
        <button (click)="deleteTodo(todo.id)">Delete</button>
      </td>
    </tr>
  </tbody>
</table>
    </div>
  `,
  styles: [`
    input { padding: 5px; margin-right: 5px; }
    button { padding: 5px 10px; margin-left:5px; cursor:pointer; }
    ul { list-style:none; padding-left:0; }
    li {
      background:#fff; margin-bottom:5px; padding:10px; border-radius:4px;
      display:flex; justify-content:space-between; align-items:center;
    }
  `]
})
export class TodoListComponent {
  todos: any = [];
  newTitle = '';
  private todoService = inject(TodoService);
  // addTodo() {
  //   if (!this.newTitle.trim()) return;
  //   this.todos.push({ id: Date.now(), title: this.newTitle.trim() });
  //   this.newTitle = '';
  // }

  // deleteTodo(id: number) {
  //   this.todos = this.todos.filter(t => t.id !== id);
  // }

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getAll().subscribe({
      next: (todos) =>  this.todos = todos,
      error: (err) => console.error('Failed to load todos:', err)
    });
  }

  addTodo() {
    if (this.newTitle.trim()) {
      this.todoService.add(this.newTitle.trim()).subscribe({
        next: (newTodo) => {
         this.loadTodos();
          this.newTitle = ''; // Clear input
        },
        error: (err) => console.error('Failed to add todo:', err)
      });
    }
  }

  deleteTodo(id: number) {
    this.todoService.delete(id).subscribe({
      next: () => {
        //this.todos.update((current :any)  => current.filter((todo :any)  => todo.id !== id));
        this.loadTodos();
      },
      error: (err) => console.error('Failed to delete todo:', err)
    });
  }
}

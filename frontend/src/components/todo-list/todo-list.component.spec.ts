import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoListComponent } from './todo-list.component';
import { TodoService } from '../../services/todo.service';
import { of } from 'rxjs';

class MockTodoService { getAll() { return of([{ id: 1, title: 'x' }]); } add() { return of({ id: 2, title: 'y' }); } delete() { return of(null); } }

describe('TodoListComponent', () => {
  let component: TodoListComponent;
  let fixture: ComponentFixture<TodoListComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [TodoListComponent], providers: [{ provide: TodoService, useClass: MockTodoService }] }).compileComponents();
    fixture = TestBed.createComponent(TodoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('loads todos on init', () => { expect(component.todos.length).toBeGreaterThan(0); });
});

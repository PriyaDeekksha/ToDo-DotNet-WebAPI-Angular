import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TodoItem { id: number; title: string; }

@Injectable({ providedIn: 'root' })
export class TodoService {
  private base = '/api/Todos';
  constructor(private http: HttpClient) {}

  getAll(): Observable<TodoItem[]> { return this.http.get<TodoItem[]>(this.base); }
  add(title: string) { return this.http.post<TodoItem>(this.base, { title }); }
  delete(id: number) { return this.http.delete(`${this.base}/delete/${id}`); }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';
import { Paginated } from '../models/paginated';

@Injectable({ providedIn: 'root' })
export class TaskService {

  // Base de la API
  private readonly apiBase = 'http://20.151.98.64:8000/api';

  // Recurso de tareas
  private readonly tasksUrl = `${this.apiBase}/tasks`;

  constructor(private http: HttpClient) {}

  getTasks(opts?: { page?: number; per_page?: number; completed?: boolean | null }): Observable<Paginated<Task>> {
    let params = new HttpParams();

    if (opts?.page != null) params = params.set('page', String(opts.page));
    if (opts?.per_page != null) params = params.set('per_page', String(opts.per_page));
    if (opts?.completed !== null && opts?.completed !== undefined) {
      params = params.set('completed', String(opts.completed));
    }

    return this.http.get<Paginated<Task>>(this.tasksUrl, { params });
  }

  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.tasksUrl, task);
  }

  updateTask(id: number, patch: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(`${this.tasksUrl}/${id}`, patch);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.tasksUrl}/${id}`);
  }

  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.tasksUrl}/${id}`);
  }
}

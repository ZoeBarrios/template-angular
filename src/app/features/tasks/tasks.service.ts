import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Task {
  id: string;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly http = inject(HttpClient);

  findAll() {
    return this.http.get<Task[]>('/api/tasks');
  }

  create(title: string) {
    return this.http.post<Task>('/api/tasks', { title });
  }

  toggle({ id, done }: Task) {
    return this.http.patch<Task>(`/api/tasks/${id}`, { done: !done });
  }

  remove(id: string) {
    return this.http.delete<void>(`/api/tasks/${id}`);
  }
}

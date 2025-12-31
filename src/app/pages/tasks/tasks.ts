import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, switchMap } from 'rxjs';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { TaskDialogComponent } from './task-dialog/task-dialog';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule, MatButtonModule, MatIconModule,
    MatTableModule, MatSlideToggleModule, MatChipsModule,
    MatDialogModule, MatPaginatorModule
  ],
  templateUrl: './tasks.html',
})
export class TasksComponent {
  displayedColumns = ['completed', 'title', 'description', 'actions'];

  filterCompleted: boolean | null = null;

  pageIndex = 0; // MatPaginator es base 0
  pageSize = 10;

  private refresh$ = new BehaviorSubject<void>(undefined);

  vm$ = this.refresh$.pipe(
    switchMap(() =>
      this.tasks.getTasks({
        page: this.pageIndex + 1,
        per_page: this.pageSize,
        completed: this.filterCompleted
      })
    )
  );

  constructor(private tasks: TaskService, private dialog: MatDialog) {}

  reload(): void {
    this.refresh$.next();
  }

  setFilter(val: boolean | null): void {
    this.filterCompleted = val;
    this.pageIndex = 0;
    this.reload();
  }

  pageChanged(e: PageEvent): void {
    this.pageIndex = e.pageIndex;
    this.pageSize = e.pageSize;
    this.reload();
  }

  openCreate(): void {
    const ref = this.dialog.open(TaskDialogComponent, { width: '640px', data: {} });
    ref.afterClosed().subscribe((result: Task | null) => {
      if (!result) return;
      // Al crear, el servidor asigna user_id
      this.tasks.createTask({ ...result, completed: result.completed ?? false }).subscribe(() => this.reload());
    });
  }

  openEdit(task: Task): void {
    const ref = this.dialog.open(TaskDialogComponent, { width: '640px', data: { task } });
    ref.afterClosed().subscribe((result: Task | null) => {
      if (!result || !task.id) return;
      this.tasks.updateTask(task.id, result).subscribe(() => this.reload());
    });
  }

  toggle(task: Task): void {
    if (!task.id) return;
    this.tasks.updateTask(task.id, { completed: !task.completed }).subscribe(() => this.reload());
  }

  remove(task: Task): void {
    if (!task.id) return;
    this.tasks.deleteTask(task.id).subscribe(() => this.reload());
  }
}

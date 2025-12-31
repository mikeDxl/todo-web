import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

import { Task } from '../../../models/task';

@Component({
  selector: 'app-task-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatDialogModule, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatButtonModule
  ],
  templateUrl: './task-dialog.html',
})
export class TaskDialogComponent {
  form;

  constructor(
    private fb: FormBuilder,
    private ref: MatDialogRef<TaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { task?: Task }
  ) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: [''],
      completed: [false],
    });
    if (data?.task) {
      this.form.patchValue({
        title: data.task.title,
        description: data.task.description ?? '',
        completed: data.task.completed,
      });
    }
  }

  close(): void {
    this.ref.close(null);
  }

  save(): void {
    if (this.form.invalid) return;
    this.ref.close({
      title: this.form.value.title!,
      description: this.form.value.description ?? null,
      completed: !!this.form.value.completed,
    } as Task);
  }
}

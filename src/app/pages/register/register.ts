import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { AuthService } from '../../services/auth.service';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: './register.html',
})
export class RegisterComponent {
  error: string | null = null;
  form;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', [Validators.required]],
    });
  }

  submit(): void {
    this.error = null;
    if (this.form.invalid) return;

    const v = this.form.value;
    this.auth.register({
      name: v.name!,
      email: v.email!,
      password: v.password!,
      password_confirmation: v.password_confirmation!,
    }).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: (e) => this.error = e?.error?.message ?? 'No se pudo registrar',
    });
  }
}

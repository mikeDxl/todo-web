import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { ShellComponent } from './layout/shell/shell';
import { TasksComponent } from './pages/tasks/tasks';

export const routes: Routes = [
  // Ruta publica por defecto (compatible con SSR)
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Públicas
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protegidas
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: 'tasks', component: TasksComponent },
    ],
  },

  // comodin a login (no a una ruta protegida)
  { path: '**', redirectTo: 'login' },
];

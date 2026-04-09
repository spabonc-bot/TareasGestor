import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { TasManager } from './taks-manager/tas-manager';
import { TaksNewComponent } from './taks-new/taks-new';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'registro', component: RegisterComponent },
  { path: 'tareas', component: TasManager },
  { path: 'nueva-tarea', component: TaksNewComponent },
  { path: '**', redirectTo: '' }
];
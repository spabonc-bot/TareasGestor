import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';
import { TasManager } from './taks-manager/tas-manager';
import { TaksNewComponent } from './taks-new/taks-new';

export const routes: Routes = [
  { path: '', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'tareas', component: TasManager },
  { path: 'nueva-tarea', component: TaksNewComponent },
  { path: '**', redirectTo: '' }
];
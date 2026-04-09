import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  Usuario: string = '';
  password: string = '';

  constructor(private router: Router) {}

  iniciarSesion() {
    if (!this.Usuario || !this.password) {
      Swal.fire('Error', 'Complete todos los campos', 'error');
      return;
    }

    
    const usuario = {
      Nusuario: this.Usuario,
      password: this.password
    };
    localStorage.setItem('usuario', JSON.stringify(usuario));

    Swal.fire('Bienvenido', 'Inicio de sesión exitoso', 'success').then(() => {
      this.router.navigate(['/tareas']);
    });
  }
}

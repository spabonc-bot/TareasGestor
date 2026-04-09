import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  usuario = {
    nombre: '',
    correo: '',
    password: '',
    confirmarPassword: ''
  };

  constructor(private router: Router) {}

  validarFormulario(): string[] {
    const u = this.usuario;

    const reglas = [
      () => !u.nombre && 'El nombre es obligatorio',
      () => u.nombre.length < 3 && 'Nombre mínimo 3 caracteres',
      () => !u.correo && 'El correo es obligatorio',
      () => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.correo) && 'Correo inválido',
      () => !u.password && 'La contraseña es obligatoria',
      () => u.password.length < 6 && 'La contraseña debe tener mínimo 6 caracteres',
      () => u.password !== u.confirmarPassword && 'Las contraseñas no coinciden'
    ];

    return reglas.map(r => r()).filter(m => m) as string[];
  }

  registrarse() {
    const errores = this.validarFormulario();

    if (errores.length) {
      Swal.fire({
        icon: 'error',
        title: 'Error en el registro',
        text: errores.join(', ')
      });
      return;
    }

    const nuevoUsuario = {
      nombre: this.usuario.nombre,
      correo: this.usuario.correo,
      password: this.usuario.password
    };
    localStorage.setItem('usuario', JSON.stringify(nuevoUsuario));

    Swal.fire({
      icon: 'success',
      title: 'Registro exitoso',
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      this.router.navigate(['/']);
    });
  }
}
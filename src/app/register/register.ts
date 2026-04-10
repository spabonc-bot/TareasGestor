import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent implements OnInit {
  usuario = {
    nombre: '',
    usuario: '',
    correo: '',
    password: '',
    confirmarPassword: ''
  };

  constructor(
    private router: Router,
    private loginService: LoginService
  ) {}

  async ngOnInit() {
    await this.loginService.inicializarRegistro();
  }

  validarFormulario(): string[] {
    const u = this.usuario;
    const reglas = [
      () => !u.nombre && 'El nombre es obligatorio',
      () => u.nombre.length < 3 && 'Nombre mínimo 3 caracteres',
      () => !u.usuario && 'El usuario es obligatorio',
      () => u.usuario.length < 3 && 'Usuario mínimo 3 caracteres',
      () => !u.correo && 'El correo es obligatorio',
      () => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.correo) && 'Correo inválido',
      () => !u.password && 'La contraseña es obligatoria',
      () => u.password.length < 6 && 'Mínimo 6 caracteres',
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

    const resultado = this.loginService.registrar({
      id: 0,
      nombre: this.usuario.nombre,
      usuario: this.usuario.usuario,
      correo: this.usuario.correo,
      password: this.usuario.password
    });

    if (resultado.exito) {
      Swal.fire({
        icon: 'success',
        title: 'Registro exitoso',
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/login']);
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: resultado.mensaje
      });
    }
  }
}
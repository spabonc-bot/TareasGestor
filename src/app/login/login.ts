import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  Usuario: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private loginService: LoginService
  ) {}

  async ngOnInit() {
    await this.loginService.inicializarRegistro();
  }

  validarFormulario(): string[] {
    const reglas = [
      () => !this.Usuario && 'El usuario es obligatorio',
      () => !this.password && 'La contraseña es obligatoria'
    ];
    return reglas.map(r => r()).filter(m => m) as string[];
  }

  async iniciarSesion() {
    const errores = this.validarFormulario();

    if (errores.length) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errores.join(', ')
      });
      return;
    }

    const exito = await this.loginService.login(this.Usuario, this.password);

    if (exito) {
      Swal.fire({
        icon: 'success',
        title: 'Bienvenido',
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/tareas']);
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Usuario o contraseña incorrectos'
      });
    }
  }
}
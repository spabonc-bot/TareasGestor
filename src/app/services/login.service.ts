import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface UsuarioModel {
  id: number;
  nombre: string;
  usuario: string;
  correo: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private KEY_USUARIOS = 'usuarios';

  constructor(private http: HttpClient) {}

  async inicializarRegistro() {
    const datos = localStorage.getItem(this.KEY_USUARIOS);
    const lista: UsuarioModel[] = JSON.parse(datos || '[]');

    if (lista.length === 0) {
      try {
        const datosJSON = await firstValueFrom(
          this.http.get<UsuarioModel[]>('assets/registro.json')
        );
        localStorage.setItem(this.KEY_USUARIOS, JSON.stringify(datosJSON));
      } catch (error) {
        console.error('Error cargando registro.json', error);
      }
    }
  }

  getUsuarios(): UsuarioModel[] {
    return JSON.parse(localStorage.getItem(this.KEY_USUARIOS) || '[]');
  }

  guardarUsuarios(lista: UsuarioModel[]) {
    localStorage.setItem(this.KEY_USUARIOS, JSON.stringify(lista));
  }

  registrar(usuario: UsuarioModel): { exito: boolean; mensaje: string } {
    const usuarios = this.getUsuarios();
    
    const existe = usuarios.find(u => u.usuario === usuario.usuario);
    if (existe) {
      return { exito: false, mensaje: 'El usuario ya existe' };
    }

    usuario.id = Date.now();
    usuarios.push(usuario);
    this.guardarUsuarios(usuarios);
    
    return { exito: true, mensaje: 'Registro exitoso' };
  }

  login(usuario: string, password: string): boolean {
    const usuarios = this.getUsuarios();
    const user = usuarios.find(u => u.usuario === usuario && u.password === password);
    
    if (user) {
      localStorage.setItem('usuarioActual', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('usuarioActual');
  }

  getUsuarioActual(): UsuarioModel | null {
    const data = localStorage.getItem('usuarioActual');
    return data ? JSON.parse(data) : null;
  }

  estaLogeado(): boolean {
    return this.getUsuarioActual() !== null;
  }
}
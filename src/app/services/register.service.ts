import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface RegisterModel {
  id: number;
  nombre: string;
  usuario: string;
  correo: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private KEY = 'registros';

  constructor(private http: HttpClient) {}

  async inicializarRegistros() {
    const datos = localStorage.getItem(this.KEY);
    const lista: RegisterModel[] = JSON.parse(datos || '[]');

    if (lista.length === 0) {
      try {
        const datosJSON = await firstValueFrom(
          this.http.get<RegisterModel[]>('assets/registro.json')
        );
        localStorage.setItem(this.KEY, JSON.stringify(datosJSON));
        console.log('Registros cargados');
      } catch (error) {
        console.error('Error cargando JSON', error);
      }
    }
  }

  getRegistros(): RegisterModel[] {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  }

  guardarRegistros(lista: RegisterModel[]) {
    localStorage.setItem(this.KEY, JSON.stringify(lista));
  }

  async registrar(registro: RegisterModel): Promise<{ exito: boolean; mensaje: string }> {
    const registros = this.getRegistros();
    
    const existe = registros.find(r => r.usuario === registro.usuario);
    if (existe) {
      return { exito: false, mensaje: 'El usuario ya existe' };
    }

    registro.id = Date.now();
    registros.push(registro);
    this.guardarRegistros(registros);
    return { exito: true, mensaje: 'Registro exitoso' };
  }
}
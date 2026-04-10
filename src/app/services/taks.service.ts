import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { TaskModel } from '../models/taks';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private KEY = 'tareas';

  constructor(private http: HttpClient) {}

  async inicializarTareas() {
    const datos = localStorage.getItem(this.KEY);
    const lista: TaskModel[] = JSON.parse(datos || '[]');

    if (lista.length === 0) {
      try {
        const datosJSON = await firstValueFrom(
          this.http.get<TaskModel[]>('assets/tareas.json')
        );
        localStorage.setItem(this.KEY, JSON.stringify(datosJSON));
        console.log('Tareas cargadas desde JSON');
      } catch (error) {
        console.error('Error cargando JSON', error);
      }
    }
  }

  getTareas(): TaskModel[] {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  }

  guardarTareas(lista: TaskModel[]) {
    localStorage.setItem(this.KEY, JSON.stringify(lista));
  }

  agregar(tarea: TaskModel) {
    const lista = this.getTareas();
    lista.push(tarea);
    this.guardarTareas(lista);
  }

  actualizar(indice: number, tarea: TaskModel) {
    const lista = this.getTareas();
    if (lista[indice]) {
      lista[indice] = tarea;
      this.guardarTareas(lista);
    }
  }

  eliminar(indice: number) {
    const lista = this.getTareas();
    lista.splice(indice, 1);
    this.guardarTareas(lista);
  }

  buscarPorIndice(indice: number): TaskModel | undefined {
    return this.getTareas()[indice];
  }
}
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TaskService } from '../services/taks.service';

@Component({
  selector: 'app-taks-new',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './taks-new.html',
  styleUrls: ['./taks-new.css']
})
export class TaksNewComponent implements OnInit {

  tarea = {
    titulo: '',
    descripcion: '',
    prioridad: 'media',
    estado: 'pendiente'
  };

  editando: boolean = false;
  indiceEditando: number = -1;

  constructor(
    private router: Router,
    private taskService: TaskService
  ) {}

  async ngOnInit() {
    await this.taskService.inicializarTareas();
    
    const datos = localStorage.getItem('tareaEditando');
    if (datos) {
      const edit = JSON.parse(datos);
      this.tarea = edit.tarea;
      this.editando = true;
      this.indiceEditando = edit.indice;
      localStorage.removeItem('tareaEditando');
    }
  }

  validarFormulario(): string[] {
    const t = this.tarea;
    const reglas = [
      () => !t.titulo.trim() && 'El título es obligatorio',
      () => t.titulo.length < 3 && 'El título debe tener mínimo 3 caracteres',
      () => !t.descripcion.trim() && 'La descripción es obligatoria'
    ];
    return reglas.map(r => r()).filter(m => m) as string[];
  }

  guardarTarea() {
    const errores = this.validarFormulario();

    if (errores.length) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errores.join(', ')
      });
      return;
    }

    if (this.editando) {
      const tareaActualizada = {
        id: this.taskService.getTareas()[this.indiceEditando].id,
        ...this.tarea
      };
      this.taskService.actualizar(this.indiceEditando, tareaActualizada);
      Swal.fire({
        icon: 'success',
        title: 'Tarea actualizada',
        timer: 1500,
        showConfirmButton: false
      });
    } else {
      const listaTareas = this.taskService.getTareas();
      if (listaTareas.length >= 10) {
        Swal.fire({
          icon: 'warning',
          title: 'Límite alcanzado',
          text: 'Máximo 10 tareas permitidas'
        });
        return;
      }
      const nuevaTarea = {
        id: Date.now(),
        ...this.tarea
      };
      this.taskService.agregar(nuevaTarea);
      Swal.fire({
        icon: 'success',
        title: 'Tarea guardada',
        timer: 1500,
        showConfirmButton: false
      });
    }

    this.router.navigate(['/tareas']);
  }

  cancelar() {
    this.router.navigate(['/tareas']);
  }
}
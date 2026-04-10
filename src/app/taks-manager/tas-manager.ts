import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { TaskService } from '../services/taks.service';

@Component({
  selector: 'app-tas-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tas-manager.html',
  styleUrls: ['./tas-manager.css']
})
export class TasManager implements OnInit {

  listaTareas: any[] = [];
  filtroActual: string = 'todas';

  constructor(
    private router: Router,
    private taskService: TaskService
  ) {}

  async ngOnInit() {
    await this.taskService.inicializarTareas();
    this.cargarTareas();
  }

  cargarTareas() {
    this.listaTareas = this.taskService.getTareas();
  }

  irANuevaTarea() {
    this.router.navigate(['/nueva-tarea']);
  }

  editarTarea(indice: number) {
    const tarea = this.listaTareas[indice];
    localStorage.setItem('tareaEditando', JSON.stringify({
      indice: indice,
      tarea: tarea
    }));
    this.router.navigate(['/nueva-tarea']);
  }

  eliminarTarea(indice: number) {
    Swal.fire({
      title: '¿Eliminar tarea?',
      text: `Se eliminará "${this.listaTareas[indice].titulo}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar'
    }).then(res => {
      if (res.isConfirmed) {
        this.taskService.eliminar(indice);
        this.cargarTareas();
        Swal.fire('Eliminada', '', 'success');
      }
    });
  }

  cambiarEstado(indice: number, estado: string) {
    const tarea = this.listaTareas[indice];
    tarea.estado = estado;
    this.taskService.actualizar(indice, tarea);
    this.cargarTareas();
  }

  tareasFiltradas() {
    if (this.filtroActual === 'todas') return this.listaTareas;
    return this.listaTareas.filter(t => t.estado === this.filtroActual);
  }

  cerrarSesion() {
    Swal.fire({
      title: 'Cerrar sesión',
      text: '¿Desea salir?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Salir',
      cancelButtonText: 'Cancelar'
    }).then(res => {
      if (res.isConfirmed) {
        localStorage.removeItem('usuario');
        this.router.navigate(['/login']);
      }
    });
  }
}
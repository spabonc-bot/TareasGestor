import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-taks-new',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './taks-new.html',
  styleUrls: ['./taks-new.css']
})
export class TaksNewComponent {
  tarea = {
    titulo: '',
    descripcion: '',
    prioridad: 'media',
    estado: 'pendiente'
  };

  @Output() tareaAgregada = new EventEmitter<any>();

  validarFormulario(): string[] {
    const t = this.tarea;
    const reglas = [
      () => !t.titulo.trim() && 'El título es obligatorio',
      () => t.titulo.length < 3 && ' Título mínimo 3 caracteres',
      () => !t.descripcion.trim() && 'Descripción  obligatoria'
    ];
    return reglas.map(r => r()).filter(m => m) as string[];
  }

  agregarTarea() {
    const errores = this.validarFormulario();
    if (errores.length) {
      Swal.fire('Error', errores.join(', '), 'error');
      return;
    }

    this.tareaAgregada.emit({ ...this.tarea });
    this.limpiar();
    Swal.fire('Éxito', 'Tarea agregada', 'success');
  }

  limpiar() {
    this.tarea = {
      titulo: '',
      descripcion: '',
      prioridad: 'media',
      estado: 'pendiente'
    };
  }
}

import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Elemento {
  id: number;
  nombre: string;
  completado: boolean;
}

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.scss']
})
export class ItemListComponent {
  // @HostBinding para modificar clases del host
  @HostBinding('class.dark-theme') isDarkMode = false;

  // Array de elementos para el listado
  elementos: Elemento[] = [
    { id: 1, nombre: 'Elemento 1', completado: false },
    { id: 2, nombre: 'Elemento 2', completado: false },
    { id: 3, nombre: 'Elemento 3', completado: false },
    { id: 4, nombre: 'Elemento 4', completado: false },
    { id: 5, nombre: 'Elemento 5', completado: false }
  ];

  // Función para agregar nuevo elemento
  agregarElemento(nombreElemento: string): void {
    if (nombreElemento && nombreElemento.trim() !== '') {
      const nuevoElemento: Elemento = {
        id: this.elementos.length + 1,
        nombre: nombreElemento,
        completado: false
      };
      this.elementos.push(nuevoElemento);
    }
  }

  // Función para eliminar elemento
  eliminarElemento(index: number): void {
    this.elementos.splice(index, 1);
  }
}

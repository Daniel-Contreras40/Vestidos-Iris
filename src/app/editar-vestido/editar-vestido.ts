import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Vestido } from '../services/vestido';

@Component({
  selector: 'app-editar-vestido',
  standalone: true,

  imports: [FormsModule],

  templateUrl: './editar-vestido.html',
  styleUrl: './editar-vestido.css',
})
export class EditarVestido {

  id = 1;

  nombre = '';
  precio = 0;
  talla = '';

  constructor(
    private servicioVestidos: Vestido
  ) {}

  cargarVestido() {

    const vestido =
      this.servicioVestidos
        .obtenerVestidoPorId(this.id);

    if (vestido) {

      this.nombre = vestido.nombre;
      this.precio = vestido.precio;
      this.talla = vestido.talla;

    }

  }

  actualizarVestido() {

    this.servicioVestidos.actualizarVestido(
      this.id,
      {
        nombre: this.nombre,
        precio: this.precio,
        talla: this.talla
      }
    );

    alert('Vestido actualizado');

  }

}
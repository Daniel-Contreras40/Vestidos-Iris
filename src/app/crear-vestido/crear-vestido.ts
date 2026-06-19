import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Vestido } from '../services/vestido';

@Component({
  selector: 'app-crear-vestido',
  standalone: true,

  imports: [FormsModule],

  templateUrl: './crear-vestido.html',
  styleUrl: './crear-vestido.css',
})
export class CrearVestido {

  nombre = '';
  precio = 0;
  talla = '';
  categoria = '';
  descripcion = '';

  constructor(
    private servicioVestidos: Vestido
  ) {}

  guardarVestido() {

    const nuevoVestido = {

      id: Date.now(),

      nombre: this.nombre,

      precio: this.precio,

      talla: this.talla,

      categoria: this.categoria,

      descripcion: this.descripcion,

    };

    this.servicioVestidos.agregarVestido(
      nuevoVestido
    );

    alert('Vestido guardado correctamente');

    this.nombre = '';
    this.precio = 0;
    this.talla = '';
    this.categoria = '';
    this.descripcion = '';

  }

}
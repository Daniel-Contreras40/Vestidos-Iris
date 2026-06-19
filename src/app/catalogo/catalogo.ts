import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Vestido } from '../services/vestido';

@Component({
  selector: 'app-catalogo',
  standalone: true,

  imports: [CommonModule, RouterLink],

  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {

  vestidos: any[] = [];

  constructor(private servicioVestidos: Vestido) {

    this.vestidos =
      this.servicioVestidos.obtenerVestidos();

  }

  eliminar(id: number) {

  this.servicioVestidos.eliminarVestido(id);

  this.vestidos =
    this.servicioVestidos.obtenerVestidos();

  }


}
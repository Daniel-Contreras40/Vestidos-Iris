import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Vestido {

  // Lista de vestidos almacenados temporalmente
  vestidos = [

  {
    id: 1,
    nombre: 'Vestido de Novia Elegante',
    precio: 8500,
    talla: 'M',
    categoria: 'Novia',
    descripcion: 'Vestido elegante para bodas con diseño clásico.',
    imagen: '/img/novia.png'
  },
  {
    id: 2,
    nombre: 'Vestido XV Princesa',
    precio: 9200,
    talla: 'G',
    categoria: 'Quinceañera',
    descripcion: 'Vestido de quince años con estilo princesa.',
    imagen: '/img/xv.png'
  },
  {
    id: 3,
    nombre: 'Diseño Exclusivo',
    precio: 7800,
    talla: 'CH',
    categoria: 'Exclusivo',
    descripcion: 'Diseño único personalizado para eventos especiales.',
    imagen: '/img/exclusivo.png'
  }

  ];

  // Devuelve todos los vestidos
  obtenerVestidos() {
    return this.vestidos;
  }

  // Agrega un nuevo vestido
  agregarVestido(vestido: any) {

  this.vestidos.push(vestido);

  }

  // Elimina un vestido por id
  eliminarVestido(id: number) {

  this.vestidos =
    this.vestidos.filter(
      vestido => vestido.id !== id
    );

  }

  // Busca un vestido por id
  obtenerVestidoPorId(id: number) {

    return this.vestidos.find(
      vestido => vestido.id === id
    );

  }

  // Actualiza un vestido existente
  actualizarVestido(
    id: number,
    datosActualizados: any
  ) {

  const vestido =
    this.obtenerVestidoPorId(id);

  if (vestido) {

    vestido.nombre =
      datosActualizados.nombre;

    vestido.precio =
      datosActualizados.precio;

    vestido.talla =
      datosActualizados.talla;

    }

  }

}
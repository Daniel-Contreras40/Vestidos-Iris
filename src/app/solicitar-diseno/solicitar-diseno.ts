import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-solicitar-diseno',
  standalone: true,

  imports: [FormsModule],

  templateUrl: './solicitar-diseno.html',
  styleUrl: './solicitar-diseno.css',
})
export class SolicitarDiseno {

  nombre = '';
  evento = '';
  descripcion = '';

  enviarSolicitud() {

    alert(
      'Solicitud enviada correctamente'
    );

  }

}
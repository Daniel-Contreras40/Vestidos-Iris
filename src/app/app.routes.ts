import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Catalogo } from './catalogo/catalogo';
import { DetalleVestido } from './detalle-vestido/detalle-vestido';
import { CrearVestido } from './crear-vestido/crear-vestido';
import { EditarVestido } from './editar-vestido/editar-vestido';
import { SolicitarDiseno } from './solicitar-diseno/solicitar-diseno';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'catalogo', component: Catalogo },

  { path: 'detalle', component: DetalleVestido },

  { path: 'crear', component: CrearVestido },

  { path: 'editar', component: EditarVestido },

  { path: 'solicitar-diseno', component: SolicitarDiseno }
];
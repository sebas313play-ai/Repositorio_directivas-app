import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.component.html',
  styleUrls: ['./lista.component.scss']
})
export class ListaComponent {

  elementos: string[] = [];

  estado: 'pendiente' | 'cargando' | 'exito' = 'pendiente';

  cargarDatos() {


    if (this.elementos.length > 0) {
      this.elementos = [];
      this.estado = 'pendiente';
      return;
    }


    this.estado = 'cargando';


    setTimeout(() => {

      this.elementos = [
        'Ejercicio 1',
        'Ejercicio 2',
        'Ejercicio 3',
        'Ejercicio 4',
        'Ejercicio 5'

      ];

      this.estado = 'exito';

    }, 2000);
  }

}
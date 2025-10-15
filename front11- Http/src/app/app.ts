import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { City } from './models/city.model';
import { Cities3 } from './components/cities3/cities3';
import { Productos } from './components/productos/productos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Productos],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  titulo: string = 'APP array de objetos';

  ciudades: City[] = [];
productos: any;

  async ngOnInit() {
    this.ciudades = [
      {
        id: 1,
        name: 'Armenia',
        country: 'Colombia',
        population: 303000,
      },
      {
        id: 2,
        name: 'Calarcá',
        country: 'Colombia',
        population: 75000,
      },
      {
        id: 3,
        name: 'Montenegro',
        country: 'Colombia',
        population: 42000,
      },
      {
        id: 4,
        name: 'La Tebid',
        country: 'Colombia',
        population: 39000,
      },
      {
        id: 5,
        name: 'Quimbaya',
        country: 'Colombia',
        population: 38000,
      },
      {
        id: 6,
        name: 'Circasia',
        country: 'Colombia',
        population: 30000,
      },
      {
        id: 7,
        name: 'Filandia',
        country: 'Colombia',
        population: 14000,
      },
      {
        id: 8,
        name: 'Salento',
        country: 'Colombia',
        population: 9500,
      },
      {
        id: 9,
        name: 'Génova',
        country: 'Colombia',
        population: 6000,
      },
      {
        id: 10,
        name: 'Córdoba',
        country: 'Colombia',
        population: 5500,
      },
      {
        id: 11,
        name: 'Buenavista',
        country: 'Colombia',
        population: 5000,
      },
      {
        id: 12,
        name: 'Pijao',
        country: 'Colombia',
        population: 4900,
      },
    ];
  }
}

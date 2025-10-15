import { Component, resource } from '@angular/core';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css'],
})
export class Productos {
  titulo: string = 'Lista de Productos con Resource API';

  productos = resource({
    loader: async () => {
      //const res = await fetch('http://localhost:8080/sistema/api/v1/producto');
      const res = await fetch('http://34.171.85.92:8080/sistema/api/v1/producto');
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    },
  });
}




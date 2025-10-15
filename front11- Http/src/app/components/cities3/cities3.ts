import { Component, signal, OnInit, resource } from '@angular/core';

@Component({
  selector: 'app-cities3',
  imports: [],
  templateUrl: './cities3.html',
})
export class Cities3 {

  titulo: string = 'Cities 3 array de objetos con Resource API';

  cities3 = resource({
    loader: () => {
      return fetch('http://localhost:3000/cities1').then((result) => result.json());
    },
  });
}


/*

cities3 = resource({
    loader: async () => {
      const response = await fetch('http://localhost:3000/cities');
      if (!response.ok) {
        throw new Error('Failed to fetch characters');
      }
      const data = await response.json();
      return data.results;
    },
  });

public citiesResource = resource({

    loader: async () => {
      const response = await fetch('http://localhost:3000/cities');
      if (!response.ok) {
        throw new Error('Failed to fetch characters');
      }
      const data = await response.json();

      return data.results;
    },
  });

  */

// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { HttpClient } from '@angular/common/http';
// import {FormsModule} from '@angular/forms'
// @Component({
//   selector: 'app-root',
//   imports: [FormsModule],
//   templateUrl: './app.html',
//   styleUrl: './app.css',
// })
// export class App {
//   city: string = '';
//   details:any = {};
//   constructor(public hc: HttpClient) {}
//   getWeather() {
//     this.hc.get(
//       `http://api.weatherapi.com/v1/current.json?key=be96115c8a3b4ab7b2655227252807&q=${this.city}`
//     )
//       .subscribe((res: any) => {
//         this.details = res.current;
//         this.city=''
//       })
//   }
// }
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   name: string = ''; 
   url: any = {};

  constructor(public c: HttpClient) {}
  getpoko() {
    if (!this.name) return;

    const apiUrl = `https://pokeapi.co/api/v2/pokemon/${this.name.toLowerCase()}`;

    this.c.get(apiUrl).subscribe(
      (res: any) => {
        this.url = {
          name: res.name,
          image: res.sprites?.front_default
        };
        this.name = '';
      },
      err => {
        console.error('Pokémon not found:', err);
        this.url = { name: 'Not found', image: '' };
      }
    );
  }
   

  }
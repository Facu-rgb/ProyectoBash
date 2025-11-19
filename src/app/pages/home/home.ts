import { Component } from '@angular/core';
import { Juego } from '../../models/juego';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',           // Nombre del componente para usarlo en HTML
  imports: [CommonModule],        // Importa el módulo necesario para *ngFor y directivas comunes
  templateUrl: './home.html',     // Archivo HTML asociado
  styleUrl: './home.css'          // Archivo CSS del componente
})
export class Home {
  public infoJuego: Juego[];       // Arreglo que almacenará todos los productos a mostrar

  constructor() {
    // Se inicializan los juegos que se usarán en el *ngFor
    this.infoJuego = [
      {
        id: 1,
        titulo: "Pokemon Dash",
        descripcion:
          "Acompañá a Pikachu en una serie de emocionantes carreras a través de diferentes terrenos y circuitos. Usando la pantalla táctil.",
        precio: 49.99,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9-JPH0nHL9XPLzdv783dH920LBydRSZxWWQ&s",
        alt: "Arte promocional del videojuego Stellar Frontier con una nave espacial en combate"
      },
      {
        id: 2,
        titulo: "Mario Kart Turbo",
        descripcion:
          "Corre a toda velocidad en pistas clásicas y nuevas, usando objetos para adelantar rivales y convertirte en el campeón del circuito.",
        precio: 29.99,
        img: "https://uvejuegos.com/img/caratulas/7116/Caja_NDS_MarioKart[1].jpg",
        alt: "Coche futurista en una pista con luces de neón del juego Neon Drift"
      },
      {
        id: 3,
        titulo: "Chrono Trigger Remaster",
        descripcion:
          "Viajá en el tiempo con Crono y sus amigos para salvar el futuro en este legendario RPG con combates por turnos y una historia inolvidable.",
        precio: 59.99,
        img: "https://m.media-amazon.com/images/I/71u16EWvXoL._SL1117_.jpg",
        alt: "Personaje con una espada brillante controlando el tiempo en ChronoForge"
      },
      {
        id: 4,
        titulo: "Echoes of Ruin",
        descripcion:
          "Compite con los personajes más icónicos de Nintendo y SEGA en divertidos eventos deportivos llenos de acción y desafío.",
        precio: 34.99,
        img: "https://uvejuegos.com/img/caratulas/34018/marioson76ic%20copia.jpg",
        alt: "Paisaje postapocalíptico con ruinas y neones del juego Echoes of Ruin"
      }
    ];
  }
}

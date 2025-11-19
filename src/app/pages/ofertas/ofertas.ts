import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ofertas',
  imports: [CommonModule],
  templateUrl: './ofertas.html',
  styleUrl: './ofertas.css'
})
export class OfertasComponent {

  public ofertas = [
    {
      titulo: "Pac-Man",
      descripcion: "El clásico arcade vuelve con su jugabilidad retro intacta.",
      precioAnterior: 9.99,
      precioActual: 3.99,
      img: ""
    },
    {
      titulo: "Mega Man 2",
      descripcion: "Una aventura de acción con jefes memorables y desafíos únicos.",
      precioAnterior: 14.99,
      precioActual: 6.49,
      img: ""
    },
    {
      titulo: "Galaga",
      descripcion: "Defendé la galaxia en este shooter espacial legendario.",
      precioAnterior: 11.99,
      precioActual: 4.99,
      img: ""
    },
    {
      titulo: "Street Fighter II",
      descripcion: "Los combates más icónicos de los 90 están de vuelta.",
      precioAnterior: 19.99,
      precioActual: 8.99,
      img: ""
    },
    {
      titulo: "Donkey Kong",
      descripcion: "Salvá a Pauline mientras escalás plataformas clásicas.",
      precioAnterior: 12.99,
      precioActual: 5.99,
      img: ""
    },
    {
      titulo: "Space Invaders",
      descripcion: "El shooter más influyente de la historia.",
      precioAnterior: 10.99,
      precioActual: 4.49,
      img: ""
    },
    {
      titulo: "Frogger",
      descripcion: "Ayudá a la rana a cruzar calles peligrosas y ríos.",
      precioAnterior: 8.99,
      precioActual: 3.49,
      img: ""
    },
    {
      titulo: "Bubble Bobble",
      descripcion: "Atrapa enemigos con burbujas y avanzá niveles únicos.",
      precioAnterior: 13.99,
      precioActual: 5.99,
      img: ""
    },
    {
      titulo: "Tetris Classic",
      descripcion: "El puzzle más famoso del mundo en su versión retro.",
      precioAnterior: 15.99,
      precioActual: 6.99,
      img: ""
    },
    {
      titulo: "Contra",
      descripcion: "Acción y disparos sin freno en este clásico de Konami.",
      precioAnterior: 16.99,
      precioActual: 7.99,
      img: ""
    },
    {
      titulo: "Final Fight",
      descripcion: "Un beat 'em up legendario lleno de golpes y acción callejera.",
      precioAnterior: 17.99,
      precioActual: 7.49,
      img: ""
    },
    {
      titulo: "Double Dragon",
      descripcion: "Billy y Jimmy vuelven a repartir golpes épicos.",
      precioAnterior: 14.99,
      precioActual: 6.49,
      img: ""
    },
    {
      titulo: "Metal Slug",
      descripcion: "Disparos, vehículos y humor en un run ’n gun inolvidable.",
      precioAnterior: 19.99,
      precioActual: 9.49,
      img: ""
    },
    {
      titulo: "Marvel vs Capcom",
      descripcion: "Peleas intensas con héroes icónicos de ambos universos.",
      precioAnterior: 24.99,
      precioActual: 10.99,
      img: ""
    },
    {
      titulo: "The King Of Fighters 98",
      descripcion: "Uno de los mejores juegos de lucha de la historia.",
      precioAnterior: 21.99,
      precioActual: 9.49,
      img: ""
    }
  ];

}

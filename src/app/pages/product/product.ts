import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Juego } from '../../models/juego';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {
  public equipamiento: Juego[];
  public consolas: Juego[];
  public accesorios: Juego[];

  // Producto seleccionado para mostrar en modal
  public productoSeleccionado: Juego | null = null;

  constructor() {
    // EQUIPAMIENTO GAMER
    this.equipamiento = [
      {
        id: 1,
        titulo: "Silla Gamer Redragon Horus",
        descripcion: "Silla ergonómica con soporte lumbar ajustable y reposabrazos 4D.",
        precio: 199.99,
        img: "https://redragon.es/content/uploads/2021/12/C221-BW-GAIA.png",
        alt: "Silla Gamer Redragon Horus"
      },
      {
        id: 2,
        titulo: "Monitor Curvo Samsung Odyssey 27",
        descripcion: "Pantalla QHD 165Hz con tecnología FreeSync Premium.",
        precio: 349.99,
        img: "https://pccenter.com.ar/cdn/shop/files/FotosTiejikndaOnline.jpg?v=1737379548",
        alt: "Monitor Curvo Samsung Odyssey"
      },
      {
        id: 3,
        titulo: "Micrófono HyperX QuadCast",
        descripcion: "Micrófono profesional con iluminación RGB y antipop integrado.",
        precio: 129.99,
        img: "https://www.scphardstore.com/wp-content/uploads/Microfono-HyperX-SoloCast-USB-Negro-HMIS1X-XX-BK-G-4P5P8AA.png",
        alt: "Micrófono HyperX QuadCast"
      },
      {
        id: 4,
        titulo: "Alfombrilla Razer Goliathus Extended",
        descripcion: "Base antideslizante y superficie optimizada para sensores ópticos.",
        precio: 29.99,
        img: "https://m.media-amazon.com/images/I/51yhrviUdWL._AC_SL1500_.jpg",
        alt: "Alfombrilla Razer Goliathus Extended"
      },
      {
        id: 5,
        titulo: "Gabinete NZXT H510",
        descripcion: "Gabinete mid-tower con vidrio templado y excelente flujo de aire.",
        precio: 99.99,
        img: "https://m.media-amazon.com/images/I/71QjCG6NZQL._AC_SL1500_.jpg",
        alt: "Gabinete NZXT H510"
      }
    ];

    // CONSOLAS
    this.consolas = [
      {
        id: 6,
        titulo: "PlayStation 5",
        descripcion: "Consola de nueva generación con SSD ultrarrápido y control DualSense.",
        precio: 499.99,
        img: "https://m.media-amazon.com/images/I/61OFeihbEZL._SL1500_.jpg",
        alt: "PlayStation 5"
      },
      {
        id: 7,
        titulo: "Xbox Series X",
        descripcion: "Consola de alto rendimiento con 1TB SSD y soporte 4K nativo.",
        precio: 499.99,
        img: "https://i5.walmartimages.com/seo/Microsoft-Xbox-Series-X_b562417b-7584-4740-983b-422cb2832fb9.7ef4114105e8cbe37cc4125a3cb125f0.jpeg",
        alt: "Xbox Series X"
      },
      {
        id: 8,
        titulo: "Nintendo Switch OLED",
        descripcion: "Pantalla OLED de 7'', colores más vibrantes y modo portátil mejorado.",
        precio: 349.99,
        img: "https://www.necxus.com.ar/products_image/35569/1000x1000_3.jpg",
        alt: "Nintendo Switch OLED"
      },
      {
        id: 9,
        titulo: "Play Station 4 Slim",
        descripcion: "Versión más ligera y silenciosa de la PS4 original.",
        precio: 249.99,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWdp_sU5w_Sr1YDzofHf4TZbhCLpL23Ycn0Q&s",
        alt: "PlayStation 4 Slim"
      },
      {
        id: 10,
        titulo: "Xbox One S",
        descripcion: "Disfrutá tus juegos favoritos con soporte HDR y Blu-ray 4K.",
        precio: 229.99,
        img: "https://i5.walmartimages.com/seo/Microsoft-Xbox-One-S-1TB-Console-White-234-01249_1bca4ec9-a357-4c3d-905c-7504dd6303e4.cdb4c612266bc19cff19a798fc6045a7.jpeg",
        alt: "Xbox One S"
      }
    ];

    // ACCESORIOS
    this.accesorios = [
      {
        id: 11,
        titulo: "Auriculares Logitech G Pro X",
        descripcion: "Audio envolvente 7.1 y micrófono desmontable con cancelación de ruido.",
        precio: 119.99,
        img: "https://mexx-img-2019.s3.amazonaws.com/38267_1.jpeg",
        alt: "Auriculares Logitech G Pro X"
      },
      {
        id: 12,
        titulo: "Mando Xbox Wireless",
        descripcion: "Control inalámbrico con diseño ergonómico y conexión Bluetooth.",
        precio: 59.99,
        img: "https://assets.xboxservices.com/assets/b1/4c/b14c37de-b140-474b-a05e-29c6fdd7d973.jpg?n=X1-Controller-4600923_Gallery-0_01_1056x594.jpg",
        alt: "Mando Xbox Wireless"
      },
      {
        id: 13,
        titulo: "Teclado Mecánico Redragon Kumara",
        descripcion: "Switches Outemu Blue y retroiluminación RGB personalizable.",
        precio: 59.99,
        img: "https://compucordoba.com.ar/img/Public/1078/31243-producto-64fa4e1.jpg",
        alt: "Teclado Mecánico Redragon Kumara"
      },
      {
        id: 14,
        titulo: "Mouse Razer Viper Mini",
        descripcion: "Sensor óptico de alta precisión y peso ultraligero de 61g.",
        precio: 39.99,
        img: "https://acdn-us.mitiendanube.com/stores/001/474/949/products/rz013250100-11-6f9c62fec1e548703016399712020118-1024-1024.png",
        alt: "Mouse Razer Viper Mini"
      },
      {
        id: 15,
        titulo: "Base de Carga DualSense",
        descripcion: "Carga simultáneamente dos controles PS5 de forma rápida y segura.",
        precio: 29.99,
        img: "https://stylewatch.vtexassets.com/arquivos/ids/199230/base_de_carga_play_charging_station_ps5_dualsense_3.jpg?v=637683827613830000",
        alt: "Base de Carga DualSense"
      }
    ];
  }

  /**
   * Muestra la información completa del producto seleccionado (abre modal)
   */
  verMas(producto: Juego) {
    this.productoSeleccionado = producto;
  }

  /**
   * Cierra el modal
   */
  cerrarModal() {
    this.productoSeleccionado = null;
  }
}

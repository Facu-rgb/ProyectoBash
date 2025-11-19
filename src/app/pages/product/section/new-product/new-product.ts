import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Juego } from '../../../../models/juego';
import { CommonModule } from '@angular/common';

/**
 * FormGroup  → agrupa y gestiona el estado de varios inputs del formulario.
 * FormControl → representa un campo individual (input) dentro del FormGroup.
 * ReactiveFormsModule → habilita y permite usar formularios reactivos en Angular.
 * Validators → reglas que validan los valores ingresados (required, email, min, etc.).
 */

@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css'
})
export class NewProduct {

  /**
   * Formulario reactivo "nuevoProducto":
   * - Cada FormControl representa un input del HTML.
   * - Validators.required obliga a que el campo contenga un valor.
   * - img y alt son opcionales, así que no tienen validadores.
   */
  nuevoProducto = new FormGroup({
    titulo: new FormControl('', Validators.required),
    descripcion: new FormControl('', Validators.required),
    precio: new FormControl(null, Validators.required),
    img: new FormControl(''),
    alt: new FormControl('')
  });

  /**
   * coleccionProductos:
   * - Arreglo donde se guardan todos los productos creados.
   * - Usa la interfaz Juego, así todos los objetos deben respetar esa estructura.
   */
  coleccionProductos: Juego[] = [];

  /**
   * contadorID:
   * - Propiedad privada para generar IDs incrementales.
   * - Evita que el usuario decida el ID y asegura que no se repitan.
   */
  private contadorID = 1;

  /**
   * crearProducto():
   * - Método que se ejecuta al enviar el formulario.
   * - Verifica primero que el formulario sea válido.
   * - Crea un objeto "nuevoProducto" con los valores del formulario.
   * - Asigna id automáticamente.
   * - Guarda el producto en coleccionProductos.
   * - Resetea el formulario una vez agregado.
   */
  crearProducto() {
    if (this.nuevoProducto.valid) {
      
      // Creación del objeto respetando la interfaz Juego
      const nuevoProducto: Juego = {
        id: this.contadorID++, // único valor asignado por el sistema
        titulo: this.nuevoProducto.value.titulo!,
        descripcion: this.nuevoProducto.value.descripcion!,
        precio: this.nuevoProducto.value.precio!
        // img y alt no se incluyen porque son opcionales
      };

      // Agrega el producto a la colección
      this.coleccionProductos.push(nuevoProducto);

      // Muestra información útil en consola para depuración
      console.log("nueva tarjeta agregada: ", nuevoProducto);
      console.log("estado de la coleccion actual: ", this.coleccionProductos);

      alert("se creó la tarjeta con éxito");

      // Limpia el formulario para volver a usarlo
      this.nuevoProducto.reset();
    }
  }
}

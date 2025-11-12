import { Juego } from '../../../../models/juego';
import { Component } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


/*
FormGroup;directiva de formularios que agrupa una serie de Datos
FormControl;utlizada junto a form group para tomar el valor de una propiedad individual en el formulario
ReactiveFormsModuleActiva el uso de formularios reactivos --> se ejecutan mediate una accion
y se relaciona HTML (interfaz grafica) con Ts (componente logica)
Validators; pide o requiere que un valor exista o sea validado como necesario
*/



@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css'
})


export class NewProduct {
  nuevoProducto = new FormGroup({
    titulo: new FormControl('', Validators.required),
    descripcion: new FormControl('', Validators.required),
    precio: new FormControl(null, Validators.required),
    img: new FormControl('')
  });



  coleccionProductos: Juego[] = [];

  private contadorID = 1;


  crearTarjeta() {

    if (this.nuevoProducto.valid) {
      const nuevaTarjeta: Juego = {
        id: this.contadorID++,

         
        titulo: this.nuevoProducto.value.titulo!,
        descripcion: this.nuevoProducto.value.descripcion!,
        precio: this.nuevoProducto.value.precio!,
        img: this.nuevoProducto.value.img!
      };
      this.coleccionProductos.push(nuevaTarjeta);
      
      console.log("nueva tarjeta creada:", nuevaTarjeta);
      console.log("coleccion de productos:", this.coleccionProductos);

      alert('Producto creado con exito' + nuevaTarjeta.titulo);

      this.nuevoProducto.reset();
    }
  }
}
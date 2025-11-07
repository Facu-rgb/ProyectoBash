import { DomElementSchemaRegistry } from '@angular/compiler';
import { Juego } from '../../../../models/juego';
import { Component } from '@angular/core';
import { FormGroup,FormControl,ReactiveFormsModule, Validators } from '@angular/forms';



/*
FormGroup;directiva de formularios que agrupa una serie de Datos
FormControl;utlizada junto a form group para tomar el valor de una propiedad individual en el formulario
ReactiveFormsModuleActiva el uso de formularios reactivos --> se ejecutan mediate una accion
y se relaciona HTML (interfaz grafica) con Ts (componente logica)
Validators; pide o requiere que un valor exista o sea validado como necesario
*/



@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule],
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

private contadorid = 1;


crearTarjeta(){}






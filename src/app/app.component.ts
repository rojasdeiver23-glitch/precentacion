import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // === EDITA ESTOS DATOS ===
  foto: string = 'assets/foto.jpg'; 
  nombreCompleto: string = 'DEIVER JIMENEZ';
  asignatura: string = 'Programación Basada en Componentes';
  biografia: string = 'Deiver Rojas es un apasionado de los autos y las motos, fan de juegos como GTA, Far Cry y Red Dead Redemption. Le interesa la tecnología, en especial los celulares y los drones, y disfruta aprender sobre programación y bases de datos.';
  // =========================
}

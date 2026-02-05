import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-perfil-screen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './perfil-screen.html',
  styleUrl: './perfil-screen.scss'
})
export class PerfilScreen {
  perfil = {
    nombre: 'Juan Carlos Rodríguez',
    email: 'juan.rodriguez@email.com',
    telefono: '+34 123 456 789',
    direccion: 'Calle Principal 123, 28001 Madrid, España',
    fechaNacimiento: '15 de marzo de 1990',
    fotoPerfil: 'assets/images/perfil-default.svg'
  };
}

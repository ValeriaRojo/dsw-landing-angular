import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-screen',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-screen.html',
  styleUrl: './home-screen.scss'
})
export class HomeScreen {
  technologies = [
    {
      name: 'Angular',
      description: 'Framework para construir aplicaciones web.',
      icon: 'star'
    },
    {
      name: 'TypeScript',
      description: 'Un superconjunto de JavaScript que añade tipado estático.',
      icon: 'code-square'
    },
    {
      name: 'Node.js',
      description: 'Entorno de ejecución para JavaScript en el servidor.',
      icon: 'diagram-3'
    }
  ];
}

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Componentes
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',

  // Componentes que usará app.html
  imports: [
    RouterOutlet,
    Navbar,
    Footer
  ],

  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('vestidos-iris');
}
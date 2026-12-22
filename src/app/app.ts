import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Main } from './main/main';

@Component({
  imports: [RouterOutlet, Liblogin, Main],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // router = inject(Router);
  protected readonly title = signal('yoannes');
  route(number: number) {
    if (number == 0) {
      // this.router.navigate(['/']);
    }
    if (number == 1) {
      // this.router.navigate(['/login']);
    }
    if (number == 2) {
      // this.router.navigate(['/']);
    }
  }
}

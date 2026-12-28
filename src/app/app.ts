import { Component, inject, signal } from '@angular/core';
import { Liblogin } from './liblogin/liblogin';
import { Main } from './main/main';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  imports: [Liblogin, Main, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('yoannes');
  public router = inject(Router);
  route(number: number) {
    if (number == 0) {
      this.router.navigate(['/']);
    }
    if (number == 1) {
      this.router.navigateByUrl('/show');
    }
    if (number == 2) {
      this.router.navigate(['add']);
    }
  }
}

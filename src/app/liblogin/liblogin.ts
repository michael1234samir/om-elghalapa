import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-liblogin',
  styleUrl: './liblogin.css',
  templateUrl: './liblogin.html',
})
export class Liblogin {
  login = signal<boolean>(false);
  selected1 = signal<boolean>(true);
  selected2 = signal<boolean>(false);
  selectuser1 = signal<boolean>(false);
  selectuser2 = signal<boolean>(false);
  select1(number: number) {
    if (number == 0) {
      this.selected2.set(false);
      this.login.set(true);

      this.selected1.set(true);
    }
    if (number == 1) {
      this.selected2.set(true);
      this.login.set(false);
      this.selected1.set(false);
    }
  }
  selectuser(number: number) {
    if (number == 0) {
      this.selectuser2.set(false);
      // this.login.set(true);

      this.selectuser1.set(true);
    }
    if (number == 1) {
   this.selectuser2.set(true);
   // this.login.set(true);

   this.selectuser1.set(false);
    }
  }
}

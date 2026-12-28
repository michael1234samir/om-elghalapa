import { Routes } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Main } from './main/main';
import { Showfamily } from './showfamily/showfamily';
import { Addfamily } from './addfamily/addfamily';

export const routes: Routes = [
  { path: 'login', component: Liblogin },
  { path: '', component: Main },
  { path: 'show', component: Showfamily },
  { path: 'add', component: Addfamily },
];

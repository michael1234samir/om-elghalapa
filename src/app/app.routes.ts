import { Routes } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Main } from './main/main';

export const routes: Routes = [
    {path:"/login",component:Liblogin},
    {path:"/",component:Main}
];

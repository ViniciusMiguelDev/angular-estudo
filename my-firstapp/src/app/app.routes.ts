import { Routes } from '@angular/router';
import { List } from './pages/list/list';
import { Home } from './pages/home/home';
import { Prop } from './pages/prop/prop';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'list', component: List },
  { path: 'prop', component: Prop },
  { path: '**', redirectTo: '' },
];

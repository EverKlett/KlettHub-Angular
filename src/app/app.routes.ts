import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'home',
    component: HomePage,
  },
  {
    path: 'to-do',
    loadComponent: () => import('./to-do-page/to-do-page').then(m => m.ToDoPage),
  },
  {
    path: 'cronometer',
    loadComponent: () => import('./cronometer-page/cronometer-page').then(m => m.CronometerPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];

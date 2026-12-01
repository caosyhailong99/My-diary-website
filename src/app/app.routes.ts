import { Routes } from '@angular/router';
import { WriteDiary } from './pages/write-diary/write-diary';
import { HomePage } from './pages/home-page/home-page';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomePage },
  { path: 'write-diary', component: WriteDiary }
];

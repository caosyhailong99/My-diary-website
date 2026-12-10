import { Routes } from '@angular/router';
import { WriteDiary } from './pages/write-diary/write-diary';
import { HomePage } from './pages/home-page/home-page';
import { LoginPage } from './pages/login-page/login-page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginPage },
  { path: 'home', component: HomePage },
  { path: 'write-diary', component: WriteDiary }
];

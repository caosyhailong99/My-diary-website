import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { email, form, required, submit } from '@angular/forms/signals';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, RouterModule],
  selector: 'app-login-page',
  styleUrls: ['./login-page.scss'],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });
  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    email(schemaPath.email, {message: 'Enter a valid email address'});
    required(schemaPath.password, {message: 'Password is required'});
  });

  onSubmit(event: Event) {
    event.preventDefault();
    const credentials = this.loginModel();
    // In a real app, this would be async:
    this.authService.login(credentials).subscribe(res => {
      console.log('Login response:', res);
    });
    console.log('Logging in with:', credentials);
  }
}

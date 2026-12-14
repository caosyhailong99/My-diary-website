import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../../environments/environment';

@Service()
export class AuthService {
  private http = inject(HttpClient);

  login(payload: {email: string, password: string}) {
    return this.http.post(`${environment.apiUrl}/auth/sign-in`, payload);
  }
}

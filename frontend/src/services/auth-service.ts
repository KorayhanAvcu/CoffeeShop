import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { LoginResponse } from '../models/login-response';
import { UserLogin } from '../models/userLogin';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  baseUrl = 'https://localhost:7000/api/users/';

  login(model: UserLogin) {
    return this.http.post<LoginResponse>(this.baseUrl + 'login', model);
  }

  decodeToken(token: string) {
    return jwtDecode<JwtPayload & { userName?: string }>(token);
  }

  // Token var mı, okunabiliyor mu ve süresi dolmamış mı?
  isLoggedIn() {
    const token = localStorage.getItem('token');
    if (!token) {
      return false;
    }
    try {
      const { exp } = this.decodeToken(token);
      return !!exp && exp * 1000 > Date.now(); // exp saniye, Date.now() milisaniye
    } catch {
      return false; // bozuk token
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    return this.router.navigate(['/login']);
  }
}

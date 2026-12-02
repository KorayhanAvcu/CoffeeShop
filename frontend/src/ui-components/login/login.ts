import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserLogin } from '../../models/userLogin';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);

  userLogin: UserLogin = { userNameOrEmail: '', password: '' };
  errorMessage = signal('');

  login() {
    this.errorMessage.set('');
    this.authService.login(this.userLogin).subscribe({
      next: (value) => {
        localStorage.setItem('token', value.token);
        const decoded = this.authService.decodeToken(value.token);
        localStorage.setItem('userName', decoded.userName ?? '');
        this.router.navigate(['/admin']);
      },
      error: (err: HttpErrorResponse) => {
        // 429: hesap geçici olarak kilitli
        this.errorMessage.set(
          err.status === 429 ? err.error : 'Kullanıcı Adı/Email veya Şifre Hatalı',
        );
      },
    });
  }
}

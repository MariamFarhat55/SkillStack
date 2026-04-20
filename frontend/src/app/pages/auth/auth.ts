import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class Auth {
  isLogin = true;
  showLoginPassword = false;
  showRegisterPassword = false;
  loading = false;
  error = '';
  keepAuthenticated = false;

  loginData = { email: '', password: '' };
  registerData = { name: '', email: '', password: '', role: 'student' };

  constructor(private authService: AuthService, private router: Router) {}

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.error = '';
    this.loading = false;
  }

  onSubmit() {
    this.loading = true;
    this.error = '';

    if (this.isLogin) {
      this.authService.login(this.loginData).subscribe({
      next: (res: any) => {
          localStorage.setItem('token', res.token);
          this.authService.setUser(res.data);
          this.loading = false;
          // Redirect based on user role
          if (res.data.role === 'instructor') {
            this.router.navigate(['/instructor-dashboard']);
          } else {
            this.router.navigate(['/student-dashboard']);
          }
        },
        error: (err) => {
          this.error = err.error?.message || 'Login failed';
          this.loading = false;
        },
        complete: () => { this.loading = false; }
      });
    } else {
      this.authService.register(this.registerData).subscribe({
        next: () => {
          this.loading = false;
          this.isLogin = true;
          this.error = '';
          alert('Account created successfully! Please login.');
        },
        error: (err) => {
          this.error = err.error?.message || 'Register failed';
          this.loading = false;
        },
        complete: () => { this.loading = false; }
      });
    }
  }
}
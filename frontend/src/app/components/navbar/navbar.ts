import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  user: any = null;
  isDark = false;

  private authService = inject(AuthService);
  private themeService = inject(ThemeService);
  private router = inject(Router);

 ngOnInit() {
  this.isDark = this.themeService.isDark();
  
  // بتسمعي للـ user$ وأي تغيير بيتحدث الـ navbar أوتوماتيك
  this.authService.user$.subscribe(user => {
    this.user = user;
  });
}

  toggleTheme() {
    this.isDark = this.themeService.toggle();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  goToDashboard() {
  console.log('User:', this.user);
  if (this.user?.role === 'instructor') {
    this.router.navigate(['/instructor-dashboard']);
  } else {
    this.router.navigate(['/student-dashboard']);
  }
}
searchQuery = '';

onSearch() {
  if (this.searchQuery.trim()) {
    this.router.navigate(['/courses'], {
      queryParams: { search: this.searchQuery }
    });
    this.searchQuery = '';
  }
}
}
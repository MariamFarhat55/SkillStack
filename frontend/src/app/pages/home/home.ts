import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CourseService } from '../../services/course';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private courseService = inject(CourseService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  courses: any[] = [];
  loading = true;

  categories = [
    { name: 'Design', color: '#667eea', courses: '142',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400' },
    { name: 'Coding', color: '#11998e', courses: '215',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400' },
    { name: 'Business', color: '#2d3561', courses: '88',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400' },
    { name: 'Marketing', color: '#1a1a2e', courses: '64',
      image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400' },
  ];

  ngOnInit() {
    this.loading = true;
    this.courseService.getAllCourses({ limit: '6' }).subscribe({
      next: (res: any) => {
        this.courses = res.data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log('Error:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  startLearning() {
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getUser();
      this.router.navigate([user?.role === 'instructor' ? '/instructor-dashboard' : '/student-dashboard']);
    } else {
      this.router.navigate(['/auth']);
    }
  }

  scrollToCourses() {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  }
}
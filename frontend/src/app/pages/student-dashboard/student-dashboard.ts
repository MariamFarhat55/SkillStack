import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CourseService } from '../../services/course';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Footer],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.css'
})
export class StudentDashboard implements OnInit {
  private courseService = inject(CourseService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  user: any = null;
  enrollments: any[] = [];
  loading = true;

 get completedCourses() {
  return this.enrollments.filter(e => parseInt(e.progress) >= 100).length;
}
 get inProgressCourses() {
  return this.enrollments.filter(e => parseInt(e.progress) > 0 && parseInt(e.progress) < 100).length;
}

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user || this.user.role !== 'student') {
      this.router.navigate(['/']);
      return;
    }
    this.loadEnrollments();
  }

  loadEnrollments() {
    this.loading = true;
    this.courseService.getMyEnrollments().subscribe({
      next: (res: any) => {
        this.enrollments = res.data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  viewCourse(id: string) {
    this.router.navigate(['/courses', id]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

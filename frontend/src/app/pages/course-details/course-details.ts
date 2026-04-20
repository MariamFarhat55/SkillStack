import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CourseService } from '../../services/course';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, Navbar, Footer],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css'
})
export class CourseDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private courseService = inject(CourseService);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

course: any = null;
lessons: any[] = [];
comments: any[] = [];
loading = true;
enrolling = false;
isEnrolled = false;
selectedLesson: any = null;
user: any = null;
newComment = '';
addingComment = false;
markingComplete = false;
isLessonCompleted = false;
selectedRating = 0;
reviewText = '';
submittingRating = false;
ratingSuccess = false;

  ngOnInit() {
    this.user = this.authService.getUser();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.loadCourse(id);
  }

 loadCourse(id: string) {
  this.courseService.getCourse(id).subscribe({
    next: (res: any) => {
      this.course = res.data;
      this.loadLessons(id);
      if (this.user?.role === 'student') {
        this.checkEnrollmentStatus(id);
      }
      this.cdr.detectChanges();
    },
    error: () => {
      this.loading = false;
      this.cdr.detectChanges();
    }
  });
}

checkEnrollmentStatus(courseId: string) {
  this.courseService.checkEnrollment(courseId).subscribe({
    next: (res: any) => {
      const enrollments = res.data || [];
      this.isEnrolled = enrollments.some(
        (e: any) => e.course?._id === courseId || e.course === courseId
      );
      this.cdr.detectChanges();
    },
    error: () => {}
  });
}

  loadLessons(courseId: string) {
    this.courseService.getCourseLessons(courseId).subscribe({
      next: (res: any) => {
        this.lessons = res.data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  enroll() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth']);
      return;
    }
    this.enrolling = true;
    this.courseService.enrollCourse(this.course._id).subscribe({
      next: () => {
        this.isEnrolled = true;
        this.enrolling = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Enrollment failed');
        this.enrolling = false;
        this.cdr.detectChanges();
      }
    });
  }

  openLesson(lesson: any) {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth']);
      return;
    }
    this.selectedLesson = lesson;
    this.isLessonCompleted = false;
    this.newComment = '';
    this.loadComments(lesson._id);
  }

  closeLesson() {
    this.selectedLesson = null;
    this.comments = [];
  }

  loadComments(lessonId: string) {
    this.courseService.getLessonComments(lessonId).subscribe({
      next: (res: any) => {
        this.comments = res.data || [];
        this.cdr.detectChanges();
      },
      error: () => {}
    });
  }

  markComplete() {
    this.markingComplete = true;
    this.courseService.markLessonComplete(this.course._id, this.selectedLesson._id).subscribe({
      next: (res: any) => {
        this.isLessonCompleted = true;
        this.markingComplete = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        if (err.error?.message === 'Lesson already marked as completed') {
          this.isLessonCompleted = true;
        }
        this.markingComplete = false;
        this.cdr.detectChanges();
      }
    });
  }
  private sanitizer = inject(DomSanitizer);

getSafeUrl(url: string) {

  const embedUrl = url.replace('watch?v=', 'embed/');
  return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
}
unenroll() {
  if (!confirm('Are you sure you want to unenroll?')) return;
  this.courseService.unenrollCourse(this.course._id).subscribe({
    next: () => {
      this.isEnrolled = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      alert(err.error?.message || 'Unenroll failed');
      this.cdr.detectChanges();
    }
  });
}
  submitComment() {
    if (!this.newComment.trim()) return;
    this.addingComment = true;
    this.courseService.addComment(this.selectedLesson._id, this.newComment).subscribe({
      next: (res: any) => {
        this.comments.unshift(res.data);
        this.newComment = '';
        this.addingComment = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.addingComment = false;
        this.cdr.detectChanges();
      }
    });
  }

submitRating() {
  if (!this.selectedRating) return;
  this.submittingRating = true;
  this.courseService.rateCourse(this.course._id, {
    rating: this.selectedRating,
    review: this.reviewText
  }).subscribe({
    next: (res: any) => {
      this.submittingRating = false;
      this.ratingSuccess = true;
      // Update the course rating on the page
      this.course.averageRating = res.data?.averageRating;
      this.course.totalRatings = res.data?.totalRatings;
      this.cdr.detectChanges();
    },
    error: (err) => {
      alert(err.error?.message || 'Rating failed');
      this.submittingRating = false;
      this.cdr.detectChanges();
    }
  });
}
}
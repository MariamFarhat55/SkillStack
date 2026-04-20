import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CourseService } from '../../services/course';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-instructor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, Navbar, Footer],
  templateUrl: './instructor-dashboard.html',
  styleUrl: './instructor-dashboard.css'
})
export class InstructorDashboard implements OnInit {
  private courseService = inject(CourseService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  user: any = null;
  courses: any[] = [];
  loading = true;
  showCreateModal = false;
  showEditModal = false;
  showLessonsModal = false;
  submitting = false;
  selectedCourse: any = null;
  selectedCourseForLessons: any = null;
  courseLessons: any[] = [];
  loadingLessons = false;
  showAddLesson = false;

  newCourse = { title: '', description: '', category: '', price: 0 , imageUrl: ''};
  editCourse = { title: '', description: '', category: '', price: 0 , imageUrl: ''};
  newLesson = { title: '', content: '', videoUrl: '', order: 1 };

  categories = ['Design', 'Coding', 'Business', 'Marketing', 'Backend', 'Frontend'];

  get totalStudents() {
    return this.courses.reduce((sum, c) => sum + (c.totalRatings || 0), 0);
  }

  get totalValue() {
    return this.courses.reduce((sum, c) => sum + (c.price || 0), 0);
  }

  get avgRating() {
    if (this.courses.length === 0) return '0';
    const total = this.courses.reduce((sum, c) => sum + (c.averageRating || 0), 0);
    return (total / this.courses.length).toFixed(1);
  }

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user || this.user.role !== 'instructor') {
      this.router.navigate(['/']);
      return;
    }
    this.loadCourses();
  }

  loadCourses() {
    this.loading = true;
    this.courseService.getAllCourses({ limit: '100' }).subscribe({
      next: (res: any) => {
        this.courses = (res.data || []).filter((c: any) => {
          const instructorId = c.instructor?._id || c.instructor;
          const userId = this.user._id || this.user.id;
          return instructorId === userId;
        });
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openCreateModal() {
    this.newCourse = { title: '', description: '', category: '', price: 0, imageUrl: ''};
    this.showCreateModal = true;
  }

  closeCreateModal() {
    this.showCreateModal = false;
  }

  createCourse() {
    if (!this.newCourse.title || !this.newCourse.description || !this.newCourse.category) return;
    this.submitting = true;
    this.courseService.createCourse(this.newCourse).subscribe({
      next: () => {
        this.submitting = false;
        this.showCreateModal = false;
        this.loadCourses();
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to create course');
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }

openEditModal(course: any) {
  this.selectedCourse = course;
  this.editCourse = {
    title: course.title,
    description: course.description,
    category: course.category,
    price: course.price,
    imageUrl: course.imageUrl || ''
  };
  this.showEditModal = true;
}

  closeEditModal() {
    this.showEditModal = false;
    this.selectedCourse = null;
  }

  updateCourse() {
    if (!this.selectedCourse) return;
    this.submitting = true;
    this.courseService.updateCourse(this.selectedCourse._id, this.editCourse).subscribe({
      next: () => {
        this.submitting = false;
        this.showEditModal = false;
        this.loadCourses();
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to update course');
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteCourse(id: string) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        this.courses = this.courses.filter(c => c._id !== id);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to delete course');
      }
    });
  }

  viewCourse(id: string) {
    this.router.navigate(['/courses', id]);
  }

  openLessonsModal(course: any) {
    this.selectedCourseForLessons = course;
    this.showLessonsModal = true;
    this.loadLessons(course._id);
  }

  closeLessonsModal() {
    this.showLessonsModal = false;
    this.selectedCourseForLessons = null;
    this.courseLessons = [];
    this.showAddLesson = false;
  }

  loadLessons(courseId: string) {
    this.loadingLessons = true;
    this.courseService.getCourseLessons(courseId).subscribe({
      next: (res: any) => {
        this.courseLessons = res.data || [];
        this.loadingLessons = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loadingLessons = false;
        this.cdr.detectChanges();
      }
    });
  }

  addLesson() {
    if (!this.newLesson.title || !this.newLesson.content) return;
    this.submitting = true;
    this.courseService.createLesson(
      this.selectedCourseForLessons._id,
      this.newLesson
    ).subscribe({
      next: () => {
        this.submitting = false;
        this.showAddLesson = false;
        this.newLesson = { title: '', content: '', videoUrl: '', order: 1 };
        this.loadLessons(this.selectedCourseForLessons._id);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to add lesson');
        this.submitting = false;
        this.cdr.detectChanges();
      }
    });
  }
  showEditLesson = false;
selectedLesson: any = null;
editLessonData = { title: '', content: '', videoUrl: '', order: 1 };

openEditLesson(lesson: any) {
  this.selectedLesson = lesson;
  this.editLessonData = {
    title: lesson.title,
    content: lesson.content,
    videoUrl: lesson.videoUrl || '',
    order: lesson.order
  };
  this.showEditLesson = true;
}

closeEditLesson() {
  this.showEditLesson = false;
  this.selectedLesson = null;
}

updateLesson() {
  if (!this.selectedLesson) return;
  this.submitting = true;
  this.courseService.updateLesson(
    this.selectedCourseForLessons._id,
    this.selectedLesson._id,
    this.editLessonData
  ).subscribe({
    next: () => {
      this.submitting = false;
      this.showEditLesson = false;
      this.loadLessons(this.selectedCourseForLessons._id);
      this.cdr.detectChanges();
    },
    error: (err) => {
      alert(err.error?.message || 'Failed to update lesson');
      this.submitting = false;
      this.cdr.detectChanges();
    }
  });
}

  deleteLesson(lessonId: string) {
    if (!confirm('Delete this lesson?')) return;
    this.courseService.deleteLesson(
      this.selectedCourseForLessons._id,
      lessonId
    ).subscribe({
      next: () => {
        this.courseLessons = this.courseLessons.filter(l => l._id !== lessonId);
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to delete lesson');
      }
    });
  }
  showStudentsModal = false;
selectedCourseForStudents: any = null;
courseStudents: any[] = [];
loadingStudents = false;

openStudentsModal(course: any) {
  this.selectedCourseForStudents = course;
  this.showStudentsModal = true;
  this.loadStudents(course._id);
}

closeStudentsModal() {
  this.showStudentsModal = false;
  this.selectedCourseForStudents = null;
  this.courseStudents = [];
}

loadStudents(courseId: string) {
  this.loadingStudents = true;
  this.courseService.getCourseStudents(courseId).subscribe({
    next: (res: any) => {
      this.courseStudents = res.data || [];
      this.loadingStudents = false;
      this.cdr.detectChanges();
    },
    error: () => {
      this.loadingStudents = false;
      this.cdr.detectChanges();
    }
  });
}
}
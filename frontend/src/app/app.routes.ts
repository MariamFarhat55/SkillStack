import { Routes } from '@angular/router';
import { Auth } from './pages/auth/auth';
import { Home } from './pages/home/home';
import { Courses } from './pages/courses/courses';
import { CourseDetails } from './pages/course-details/course-details';
import { StudentDashboard } from './pages/student-dashboard/student-dashboard';
import { InstructorDashboard } from './pages/instructor-dashboard/instructor-dashboard';




export const routes: Routes = [
  { path: '', component: Home },
  { path: 'auth', component: Auth },
  { path: 'courses', component: Courses },
  { path: 'courses/:id', component: CourseDetails },
  { path: 'student-dashboard', component: StudentDashboard },
  { path: 'instructor-dashboard', component: InstructorDashboard },
  { path: '**', redirectTo: '' },
];
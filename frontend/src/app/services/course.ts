import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private api = 'http://localhost:3000/api';
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  private getHeaders() {
    const token = this.authService.getToken();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

 getAllCourses(params?: any) {
  let query = '';
  if (params) {
    const p = new URLSearchParams(params);
    query = `?${p.toString()}`;
  }
  return this.http.get(`${this.api}/courses${query}`, {
    headers: new HttpHeaders({
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    })
  });
}
getCourseStudents(courseId: string) {
  return this.http.get(
    `${this.api}/enrollments/${courseId}/students`,
    this.getHeaders()
  );
}

getCourseLessons(courseId: string) {
  return this.http.get(`${this.api}/courses/${courseId}/lessons`);
}

createLesson(courseId: string, data: any) {
  return this.http.post(
    `${this.api}/courses/${courseId}/lessons`,
    data,
    this.getHeaders()
  );
}
updateLesson(courseId: string, lessonId: string, data: any) {
  return this.http.put(
    `${this.api}/courses/${courseId}/lessons/${lessonId}`,
    data,
    this.getHeaders()
  );
}

deleteLesson(courseId: string, lessonId: string) {
  return this.http.delete(
    `${this.api}/courses/${courseId}/lessons/${lessonId}`,
    this.getHeaders()
  );
}

enrollCourse(courseId: string) {
  return this.http.post(
    `${this.api}/courses/${courseId}/enroll`,
    {},
    this.getHeaders()
  );
}
checkEnrollment(courseId: string) {
  return this.http.get(
    `${this.api}/enrollments/my`,
    this.getHeaders()
  );
}
getMyEnrollments() {
  return this.http.get(`${this.api}/enrollments/my`, this.getHeaders());
}
markLessonComplete(courseId: string, lessonId: string) {
  return this.http.post(
    `${this.api}/enrollments/${courseId}/lessons/${lessonId}/complete`,
    {},
    this.getHeaders()
  );
}
unenrollCourse(courseId: string) {
  return this.http.delete(`${this.api}/courses/${courseId}/enroll`, this.getHeaders());
}

addComment(lessonId: string, content: string) {
  return this.http.post(
    `${this.api}/lessons/${lessonId}/comments`,
    { content },
    this.getHeaders()
  );
}

getLessonComments(lessonId: string) {
  return this.http.get(`${this.api}/lessons/${lessonId}/comments`);
}
  getCourse(id: string) {
    return this.http.get(`${this.api}/courses/${id}`);
  }

  createCourse(data: any) {
    return this.http.post(`${this.api}/courses`, data, this.getHeaders());
  }

  updateCourse(id: string, data: any) {
    return this.http.put(`${this.api}/courses/${id}`, data, this.getHeaders());
  }

  deleteCourse(id: string) {
    return this.http.delete(`${this.api}/courses/${id}`, this.getHeaders());
  }

  rateCourse(id: string, data: any) {
    return this.http.post(`${this.api}/courses/${id}/rate`, data, this.getHeaders());
  }
}

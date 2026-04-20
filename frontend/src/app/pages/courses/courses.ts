import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { CourseService } from '../../services/course';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, Navbar, Footer],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses implements OnInit {
  private courseService = inject(CourseService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);

  courses: any[] = [];
  loading = true;
  totalCourses = 0;
  currentPage = 1;
  totalPages = 1;
  limit = 9;

  searchQuery = '';
  selectedCategory = '';
  sortBy = '-createdAt';

  categories = ['All', 'Design', 'Coding', 'Business', 'Marketing'];

  

  loadCourses() {
    this.loading = true;
    const params: any = {
      page: this.currentPage,
      limit: this.limit,
      sort: this.sortBy,
    };

    if (this.searchQuery) params.search = this.searchQuery;
    if (this.selectedCategory && this.selectedCategory !== 'All') {
      params.category = this.selectedCategory;
    }

    this.courseService.getAllCourses(params).subscribe({
      next: (res: any) => {
        this.courses = res.data || [];
        this.totalCourses = res.total || 0;
        this.totalPages = res.pages || 1;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSearch() {
    this.currentPage = 1;
    this.loadCourses();
  }
  ngOnInit() {
  // Get the search query from the URL if it exists
  this.route.queryParams.subscribe(params => {
    if (params['search']) {
      this.searchQuery = params['search'];
    }
    this.loadCourses();
  });
}

  onCategoryChange(cat: string) {
    this.selectedCategory = cat;
    this.currentPage = 1;
    this.loadCourses();
  }

  onSortChange(sort: string) {
    this.sortBy = sort;
    this.loadCourses();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.loadCourses();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  viewCourse(id: string) {
    this.router.navigate(['/courses', id]);
  }

  getPages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
  
}

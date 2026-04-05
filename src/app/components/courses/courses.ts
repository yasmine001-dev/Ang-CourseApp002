import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { CategoriesService } from '../../services/categories.service';
import { ICourse } from '../../models/icourse';
import { ICategory } from '../../models/icategory';
import { DiscountPipe } from '../../pipes/discount-pipe';
import { AppDisableAfterClick } from '../../directives/app-disable-after-click';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    DiscountPipe,
    CurrencyPipe,
    AppDisableAfterClick,
  ],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit {
  categories: ICategory[] = [];
  allCourses: ICourse[] = [];
  filteredCourses: ICourse[] = [];

  selectedCategoryId: string = 'all';

  totalRegistered: number = 0;
  totalPrice: number = 0;

  error: string = '';
  loading: boolean = true;

  constructor(
    private coursesService: CoursesService,
    private categoriesService: CategoriesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.error = '';
    this.loading = true;

    this.categoriesService.getAllCategories().subscribe({
      next: (cats) => {
        this.categories = cats;

        this.coursesService.getAllCourses().subscribe({
          next: (courses) => {
            this.allCourses = courses;
            this.loading = false;
            this.filterCourses();
          },
          error: () => {
            this.error =
              'Failed to load courses. Please check your API endpoint.';
            this.loading = false;
            this.cdr.detectChanges();
          },
        });
      },
      error: () => {
        this.error =
          'Failed to load categories. Please check your API endpoint.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  filterCourses(): void {
    if (this.selectedCategoryId === 'all') {
      this.filteredCourses = [...this.allCourses];
    } else {
      this.filteredCourses = this.allCourses.filter(
        (c) => String(c.categoryId) === this.selectedCategoryId
      );
    }
    this.cdr.detectChanges();
  }

  onCategoryChange(): void {
    this.filterCourses();
  }

  register(course: ICourse): void {
    if (course.seats > 0) {
      course.seats--;
      this.totalRegistered++;
      this.totalPrice += course.price;
      this.cdr.detectChanges();
    }
  }
}

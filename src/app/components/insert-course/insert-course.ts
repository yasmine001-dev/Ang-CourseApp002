import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { CategoriesService } from '../../services/categories.service';
import { ICourse } from '../../models/icourse';
import { ICategory } from '../../models/icategory';

@Component({
  selector: 'app-insert-course',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './insert-course.html',
  styleUrl: './insert-course.css',
})
export class InsertCourse implements OnInit {
  newCourse: Omit<ICourse, 'id'> = {
    title: '',
    instructor: '',
    price: 0,
    seats: 0,
    imgUrl: '',
    categoryId: '',
  };

  categories: ICategory[] = [];
  errorMessage: string = '';
  submitting: boolean = false;

  constructor(
    private categoriesService: CategoriesService,
    private coursesService: CoursesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoriesService.getAllCategories().subscribe({
      next: (cats) => {
        this.categories = cats;
        if (cats.length > 0) {
          this.newCourse.categoryId = cats[0].id;
        }
      },
      error: () => {
        this.errorMessage = 'Failed to load categories.';
      },
    });
  }

  onSubmit(): void {
    this.submitting = true;
    this.errorMessage = '';

    this.coursesService.addCourse(this.newCourse).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        console.error('Error adding course:', err);
        this.errorMessage = 'Failed to add course. Please try again.';
        this.submitting = false;
      },
    });
  }
}

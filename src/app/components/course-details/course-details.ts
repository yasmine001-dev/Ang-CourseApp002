import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CoursesService } from '../../services/courses.service';
import { ICourse } from '../../models/icourse';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails implements OnInit, OnDestroy {
  courseId: string | null = null;
  course: ICourse | null = null;
  error: string | null = null;
  loading: boolean = true;

  private subscription: Subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private coursesService: CoursesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.courseId = idParam;

      this.subscription.add(
        this.coursesService.getCourseByID(this.courseId).subscribe({
          next: (course) => {
            this.course = course;
            this.loading = false;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error(err);
            this.error = 'Course not found';
            this.loading = false;
            this.cdr.detectChanges();
          },
        })
      );
    } else {
      this.error = 'Invalid course ID';
      this.loading = false;
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

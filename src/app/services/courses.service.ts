import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { ICourse } from '../models/icourse';

type ApiCourse = Omit<ICourse, 'categoryId'> & {
  categoryId?: string | number;
  catId?: string | number;
};

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  private readonly apiUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  private normalizeCourse(course: ApiCourse): ICourse {
    return {
      ...course,
      categoryId: String(course.categoryId ?? course.catId ?? ''),
    };
  }

  getAllCourses(): Observable<ICourse[]> {
    return this.http
      .get<ApiCourse[]>(this.apiUrl)
      .pipe(map((courses) => courses.map((course) => this.normalizeCourse(course))));
  }

  getCoursesByCategoryId(catId: string): Observable<ICourse[]> {
    if (catId === 'all') return this.getAllCourses();
    return this.getAllCourses().pipe(
      map((courses) =>
        courses.filter((c) => String(c.categoryId) === catId)
      )
    );
  }

  getCourseByID(courseId: string): Observable<ICourse> {
    return this.http
      .get<ApiCourse>(`${this.apiUrl}/${courseId}`)
      .pipe(map((course) => this.normalizeCourse(course)));
  }

  addCourse(course: Omit<ICourse, 'id'>): Observable<ICourse> {
    const payload = {
      title: course.title,
      instructor: course.instructor,
      price: course.price,
      seats: course.seats,
      imgUrl: course.imgUrl,
      catId: Number(course.categoryId),
    };

    return this.http
      .post<ApiCourse>(this.apiUrl, payload)
      .pipe(map((createdCourse) => this.normalizeCourse(createdCourse)));
  }
}

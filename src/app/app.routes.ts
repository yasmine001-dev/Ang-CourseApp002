import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Courses } from './components/courses/courses';
import { CourseDetails } from './components/course-details/course-details';
import { InsertCourse } from './components/insert-course/insert-course';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'courses', component: Courses },
  { path: 'course/:id', component: CourseDetails },
  { path: 'insertcourse', component: InsertCourse },
  { path: '**', component: NotFound },
];

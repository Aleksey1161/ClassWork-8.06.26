import { Component } from '@angular/core';

@Component({
  selector: 'app-course-info',
  imports: [],
  templateUrl: './course-info.html',
  styleUrl: './course-info.css',
})
export class CourseInfo {
  courseName = 'Angular';
  duration = '2 months';
  level = 'Beginner';
}

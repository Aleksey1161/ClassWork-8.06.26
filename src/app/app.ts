import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentCard } from './student-card/student-card';
import { CourseInfo } from './course-info/course-info';
import { TodoPreview } from './todo-preview/todo-preview';
import { Footer } from './footer/footer';
import { Content } from './content/content';
import { Header } from './header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StudentCard, CourseInfo, TodoPreview, Header, Content, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Angular Basics';
  teacher = 'Ivan Ivanov';
  lessonNumber = 4;
}

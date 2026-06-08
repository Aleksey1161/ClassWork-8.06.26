import { Component } from '@angular/core';

@Component({
  selector: 'app-todo-preview',
  imports: [],
  templateUrl: './todo-preview.html',
  styleUrl: './todo-preview.css',
})
export class TodoPreview {
      task1 = 'Install Angular';
      task2 = 'Create project';
      task3 = 'Create component';
      task4 = 'Complete homework';
}

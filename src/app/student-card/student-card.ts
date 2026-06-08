import { Component } from '@angular/core';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css',
})
export class StudentCard {
    studentName = 'Alex';
    group = 'P-21';
    speciality = 'Software Development';
}

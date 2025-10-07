import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent {
  student: any = {
    name: '',
    age: '',
    class: '',
    section: '',
    father: '',
    mother: '',
    blood: ''
  };

  constructor(private api: ApiService, private router: Router) {}

  addStudent() {
    // simple validation
    if (!this.student.name) { alert('Enter student name'); return; }
    this.api.addStudent(this.student).subscribe({
      next: () => {
        alert('Student data saved!');
        this.student = { name: '', age: '', class: '', section: '', father: '', mother: '', blood: '' };
      },
      error: () => alert('Failed to save')
    });
  }

  showData() {
    this.router.navigate(['/show-data']);
  }
}

import { Component, OnInit } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-show-data',
  templateUrl: './show-data.component.html'
})
export class ShowDataComponent implements OnInit {
  students: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getStudents().subscribe({
      next: (data: any) => this.students = data,
      error: () => alert('Failed to load students')
    });
  }
}

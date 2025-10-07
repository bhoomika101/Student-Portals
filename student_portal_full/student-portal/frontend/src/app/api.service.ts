import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  signup(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, data);
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, data);
  }

  addStudent(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/student`, data);
  }

  getStudents(): Observable<any> {
    return this.http.get(`${this.baseUrl}/students`);
  }
}

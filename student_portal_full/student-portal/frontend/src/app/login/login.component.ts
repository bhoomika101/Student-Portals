import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  onLogin() {
    if (!this.username || !this.password) { alert('Enter username and password'); return; }
    this.api.login({ username: this.username, password: this.password }).subscribe({
      next: () => {
        alert('Login successful!');
        this.router.navigate(['/student-form']);
      },
      error: err => alert(err.error?.message || 'Login failed')
    });
  }
}

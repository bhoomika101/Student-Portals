import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html'
})
export class SignupComponent {
  username = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  onSignup() {
    if (!this.username || !this.password) { alert('Enter username and password'); return; }
    this.api.signup({ username: this.username, password: this.password }).subscribe({
      next: () => {
        alert('Signup successful!');
        this.router.navigate(['/login']);
      },
      error: err => alert(err.error?.message || 'Signup failed')
    });
  }
}

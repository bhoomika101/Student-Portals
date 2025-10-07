import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<div class="container">
    <h1 class="mb-4">Student Portal</h1>
    <router-outlet></router-outlet>
  </div>`
})
export class AppComponent {}

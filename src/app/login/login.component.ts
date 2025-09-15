import { Router } from '@angular/router';
import { routes } from './../app.routes';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  constructor(private router: Router) {}

  user: any = {};

  ngOnInit() {
    let user = localStorage.getItem('$user');
    // alert(user);
    if (user) {
    } else {
      this.router.navigateByUrl('/login');
    }
  }

  onLogin() {
    if (this.user.username == 'admin' && this.user.password == '123') {
      localStorage.setItem('$user', 'admin');
      this.router.navigateByUrl('/home');
    } else {
      alert('Failed');
    }
  }
}

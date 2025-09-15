import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {} from '@angular/core';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  Login(userName: any, password: any) {
    console.log(userName, password);

    if (userName == 'admin' && password == '123') {
      alert('Login successfully!');
    } else {
      alert('Failed to login');
    }
  }
}

import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],

  standalone: true,
  imports: [
    IonicModule,
    FormsModule,
    CommonModule
  ]
})
export class LoginPage {

  username: string = '';
  password: string = '';
  rememberMe: boolean = false;

  constructor(private router: Router) { }

  onLogin() {
    if (this.username === '' || this.password === '') {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    if (this.username === 'admin' && this.password === '123') {
      this.router.navigate(['/mailbox']);
    } else {
      alert("Sai thông tin đăng nhập!");
    }
  }
}

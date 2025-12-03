import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons,
  IonInput, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { IonFooter } from '@ionic/angular/standalone';


@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.page.html',
  styleUrls: ['./add-user.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons,
    IonInput, IonButton, IonIcon,
    CommonModule, FormsModule, ReactiveFormsModule,
    RouterModule, IonFooter
  ]
})
export class AddUserPage implements OnInit {

  form!: FormGroup;
  showPassword = false;
  showConfirm = false;

  constructor(private fb: FormBuilder, private router: Router) { }

  ngOnInit() {
    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirm: ['', Validators.required]
    });
  }

  toggleShow(field: 'password' | 'confirm') {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirm = !this.showConfirm;
    }
  }

  submit() {
    if (this.form.valid) {
      console.log(this.form.value);
      // Xử lý thêm user
    }
  }

  goBack() {
    this.router.navigate(['/account']); // quay về trang account
  }
}

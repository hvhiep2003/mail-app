import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonInput,
  IonButton,
  IonIcon,
  IonToggle,
  IonButtons,
  IonFooter,
  IonToolbar,
} from '@ionic/angular/standalone';

import { RouterModule } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-account-info',
  templateUrl: './account-info.page.html',
  styleUrls: ['./account-info.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonInput,
    IonButton,
    IonIcon,
    IonToggle,
    IonButtons,
    IonFooter,
    CommonModule,
    FormsModule,
    RouterModule
  ]
})
export class AccountInfoPage implements OnInit {

  user = {
    name: '',
    email: '',
    password: '',
    active: true,
    unlock: false
  };
  constructor(private alertCtrl: AlertController) { }
  ngOnInit() { }
  edit() { }
  save() { }
  close() {
    window.history.back();
  }
  async delete() {
    const alert = await this.alertCtrl.create({
      header: '',
      message: '',
      cssClass: 'custom-delete-alert account-info-alert',
      buttons: [
        {
          text: 'Hủy',
          role: 'cancel'
        },
        {
          text: 'Xóa',
          role: 'confirm',
          handler: () => {
            console.log('Đã xóa tài khoản');
          }
        }
      ]
    });

    await alert.present();
    const msgEl = document.querySelector('ion-alert .alert-message');
    if (msgEl) {
      msgEl.innerHTML = `
      <div style="text-align:center">
        <div style="
          width:60px;
          height:60px;
          background:#ffecec;
          border-radius:50%;
          margin:0 auto;
          display:flex;
          align-items:center;
          justify-content:center;">
          <span style="font-size:40px;color:#ff3b30;">!</span>
        </div>
        <h2 style="font-weight:800;margin-top:12px;font-size:18px">
          BẠN CÓ CHẮC MUỐN XÓA TÀI KHOẢN NÀY?
        </h2>
      </div>
    `;
    }
  }
  // Hàm khóa tài khoản
  async lockAccount() {
    const alert = await this.alertCtrl.create({
      header: '',
      message: '',
      cssClass: 'custom-delete-alert',
      buttons: [
        { text: 'Hủy', role: 'cancel' },
        {
          text: 'Khóa',
          role: 'confirm',
          handler: () => {
            console.log('Tài khoản đã bị khóa');
            this.user.active = false;
          }
        }
      ]
    });

    await alert.present();

    const msgEl = document.querySelector('ion-alert .alert-message');
    if (msgEl) {
      msgEl.innerHTML = `
        <div style="text-align:center">
          <div style="
            width:60px;
            height:60px;
            background:#fff4e5;
            border-radius:50%;
            margin:0 auto;
            display:flex;
            align-items:center;
            justify-content:center;">
            <span style="font-size:40px;color:#ff9500;">!</span>
          </div>
          <h2 style="font-weight:700;margin-top:12px;font-size:18px">
            BẠN CÓ CHẮC MUỐN KHÓA TÀI KHOẢN NÀY?
          </h2>
        </div>
      `;
    }
  }
}

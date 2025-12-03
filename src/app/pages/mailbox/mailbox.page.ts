import { Component } from '@angular/core';
import { IonicModule, ModalController, MenuController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ComposeMailPage } from '../compose-mail/compose-mail.page'; // chỉ dùng cho modal

@Component({
  selector: 'app-mailbox',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule], // ❌ bỏ ComposeMailPage khỏi imports
  templateUrl: './mailbox.page.html',
  styleUrls: ['./mailbox.page.scss']
})
export class MailboxPage {
  isAdmin = true;

  constructor(
    private modalCtrl: ModalController,
    private menuCtrl: MenuController,
    private router: Router
  ) {}

  // Mở modal Soạn thư
  async openComposeMail() {
    await this.menuCtrl.close();

    const modal = await this.modalCtrl.create({
      component: ComposeMailPage, // Angular vẫn biết để tạo modal
      cssClass: 'compose-mail-modal'
    });

    await modal.present();

    const result = await modal.onDidDismiss();
    console.log('Modal closed with role:', result.role);

    if (result.role === 'cancel') {
      console.log("Trở về MailboxPage");
    }
  }

  logout() {
    // Đóng menu
    this.menuCtrl.close();
    // Navigate về login page
    this.router.navigate(['/login']);
  }
}

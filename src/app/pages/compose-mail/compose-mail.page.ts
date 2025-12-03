import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule, ActionSheetController, ModalController } from '@ionic/angular';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { ScheduleMailModalComponent } from './schedule-mail-modal.component';

@Component({
  selector: 'app-compose-mail',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  templateUrl: './compose-mail.page.html',
  styleUrls: ['./compose-mail.page.scss']
})
export class ComposeMailPage implements OnInit {

  recipient: string = '';
  subject: string = '';
  body: string = '';
  senderEmail: string = 'quynh@ezi.com';

  availableEmails: string[] = [
    'quynh@ezi.com',
    'support@ezi.com',
    'admin@ezi.com',
    'info@ezi.com'
  ];

  constructor(
    private router: Router,
    private actionSheetCtrl: ActionSheetController,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    if (!this.availableEmails.includes(this.senderEmail)) {
      this.availableEmails.unshift(this.senderEmail);
    }
  }

  onSenderEmailChange(event: any) {
    this.senderEmail = event.detail.value;
  }

  private isDraftStarted(): boolean {
    return this.recipient.trim() !== '' ||
           this.subject.trim() !== '' ||
           this.body.trim() !== '';
  }

  async presentDraftActionSheet() {
    const sheet = await this.actionSheetCtrl.create({
      cssClass: 'pill-action-sheet', // dùng class để style hình viên thuốc
      buttons: [
        {
          text: 'Xóa nháp',
          role: 'destructive',
          cssClass: 'pill-button', // class riêng cho nút
          handler: () => this.router.navigate(['/mailbox'])
        },
        {
          text: 'Lưu nháp',
          role: 'default',
          cssClass: 'pill-button save-button',
          handler: () => this.router.navigate(['/mailbox'])
        },
        {
          text: 'Hủy',
          role: 'cancel',
          cssClass: 'pill-button cancel-button' // class riêng cho nút Hủy
        }
      ]
    });

    await sheet.present();
  }


  async closeModal() {
    if (!this.isDraftStarted()) {
      this.router.navigate(['/mailbox']);
      return;
    }

    await this.presentDraftActionSheet();
  }

  async sendMail() {
    if (!this.recipient.trim() || !this.subject.trim() || !this.body.trim()) {
      console.warn('Chưa đủ thông tin');
      return;
    }

    // TODO: gọi API gửi mail
    this.router.navigate(['/mailbox']);
  }

  async presentScheduleModal() {
    const modal = await this.modalCtrl.create({
      component: ScheduleMailModalComponent,
      cssClass: 'schedule-modal',
      backdropDismiss: true
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data) {
      console.log('Scheduled mail:', data);
      // TODO: Save scheduled mail with timing
    }
  }
}

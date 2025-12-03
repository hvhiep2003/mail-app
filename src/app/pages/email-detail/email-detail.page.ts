import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonModal } from "@ionic/angular/standalone";
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import {
  IonContent,
  IonHeader,
  // IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  // IonPopover,
  // IonFab,
  // IonFabButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-email-detail',
  templateUrl: './email-detail.page.html',
  styleUrls: ['./email-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    // IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    // IonPopover,
    IonModal
    // IonFab,
    // IonFabButton
  ]
})
export class EmailDetailPage {
  email = {
    fromInitials: 'JA',
    sender: 'Jira',
    to: 'Đỗ Quỳnh',
    subject: 'Chủ đề phải là chữ in đậm và lớn hơn cỡ thường 1-2 size',
    body: 'Nội dung thì là chữ bình thường, có thể dài vài dòng để thử layout hiển thị tốt',
    date: '3/11/2025'
  };

  isActionOpen = false;
  constructor(private router: Router, private cdr: ChangeDetectorRef) { }
  closePage() {
    this.router.navigate(['/mailbox']);
  }

  openActions() {
    this.isActionOpen = true;
  }

  // reply() { console.log("Trả lời"); }
  replyAll() { console.log("Trả lời tất cả"); }
  forward() { console.log("Chuyển tiếp"); }
  markUnread() { console.log("Đánh dấu chưa đọc"); }
  delete() { console.log("Xóa thư"); }
  moveToTrash() { console.log("Chuyển vào thùng rác"); }

  closeActions() {
    this.isActionOpen = false;
  }

  reply() {
    this.isActionOpen = false; // đóng modal
    this.cdr.detectChanges(); // đảm bảo modal đã đóng

    this.router.navigate(['/compose'], {
      queryParams: {
        mode: 'reply',
        to: this.email.sender,
        subject: 'Re: ' + this.email.subject
      }
    });
  }
}

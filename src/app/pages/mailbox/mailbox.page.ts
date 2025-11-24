import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // <- bắt buộc để dùng <router-outlet>

@Component({
  selector: 'app-mailbox',
  standalone: true,        // <- quan trọng
  imports: [IonicModule, CommonModule, RouterModule],  // <- thêm RouterModule
  templateUrl: './mailbox.page.html',
  styleUrls: ['./mailbox.page.scss']
})
export class MailboxPage {
  isAdmin = true;
}

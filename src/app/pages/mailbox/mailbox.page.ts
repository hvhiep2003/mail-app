import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-mailbox',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './mailbox.page.html',
  styleUrls: ['./mailbox.page.scss']
})
export class MailboxPage {

  constructor() { }

  isAdmin = true;

}

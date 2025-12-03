import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, DatePipe, SlicePipe } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, PopoverController } from '@ionic/angular'; 
// Chỉ cần import để sử dụng trong code TypeScript (popoverController.create), không cần thêm vào imports của @Component
import { MarkMailPopoverComponent } from '../inbox/mark-mail-popover.component'; 
import { MoveMailPopoverComponent } from '../inbox/move-mail-popover.component'; 


interface Mail {
  id: string;
  sender: string;
  subject: string;
  body: string;
  date: Date;
  isRead: boolean;
  isFlagged: boolean; 
}

@Component({
  selector: 'app-all-mail',
  templateUrl: './all-mail.page.html',
  styleUrls: ['./all-mail.page.scss'],
  standalone: true,
  imports: [
    IonicModule, 
    CommonModule, 
    FormsModule, 
    NgFor, 
    SlicePipe,
    // Đã loại bỏ MarkMailPopoverComponent và MoveMailPopoverComponent khỏi imports
  ]
})
export class AllMailPage implements OnInit {
  isEditMode: boolean = false;
  searchQuery: string = '';
  selectedMails: Set<string> = new Set();
  selectedForView: string | null = null;
  
  // Dữ liệu mẫu (giữ nguyên như Inbox)
  mails: Mail[] = [
    {
      id: '1',
      sender: 'Lan@embe.com',
      subject: 'Gửi bản hợp đồng',
      body: 'Kính thưa ban quản trị hệ thống công ty tôi là fanclub của công ty chính hiệu...',
      date: new Date('2025-01-15T10:00:00'),
      isRead: false,
      isFlagged: false 
    },
    {
      id: '2',
      sender: 'dautroc@tu.com',
      subject: 'Bản gửi từ trong chúa',
      body: 'Aí muốn đi tu thì lịch hẹn hộ tôi, trong chúa rất yên tĩnh và không phải làm việc...',
      date: new Date('2025-01-14T09:30:00'),
      isRead: false,
      isFlagged: true 
    },
    {
      id: '3',
      sender: 'Quynh Dô',
      subject: 'Thư gửi đi nhề',
      body: 'Đây là nội dung của thư gửi đi',
      date: new Date('2025-01-13T15:45:00'),
      isRead: true,
      isFlagged: false 
    },
    {
      id: '4',
      sender: 'Admin@mail.com',
      subject: 'Thông báo quan trọng',
      body: 'Hệ thống sẽ bảo trì vào cuối tuần...',
      date: new Date('2025-01-12T08:00:00'),
      isRead: true,
      isFlagged: false 
    }
  ];

  filteredMails: Mail[] = [];

  constructor(private router: Router, private popoverController: PopoverController) {}

  ngOnInit() {
    this.filteredMails = [...this.mails];
  }

  goBack() {
    // Thay đổi đường dẫn theo cấu trúc ứng dụng của bạn
    this.router.navigate(['/mailbox']); 
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      this.selectedMails.clear();
    }
  }

  onSearch(event: any) {
    const query = this.searchQuery.toLowerCase();
    this.filteredMails = this.mails.filter(mail =>
      mail.sender.toLowerCase().includes(query) ||
      mail.subject.toLowerCase().includes(query) ||
      mail.body.toLowerCase().includes(query)
    );
  }

  selectAllMails() {
    const allSelected = this.selectedMails.size === this.filteredMails.length && this.filteredMails.length > 0;
    
    if (allSelected) {
      this.selectedMails.clear();
    } else {
      this.selectedMails.clear();
      this.filteredMails.forEach(mail => this.selectedMails.add(mail.id));
    }
  }

  getAvatarText(sender: string): string {
    return sender.charAt(0).toUpperCase();
  }
  
  getRelativeTime(mailDate: Date): string {
    const now = new Date('2025-01-15T12:00:00'); 
    const date = new Date(mailDate);

    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const mailDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    
    const diffTime = today.getTime() - mailDay.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const shortTime = date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    if (mailDay.getTime() === today.getTime()) {
      return shortTime; 
    } else if (mailDay.getTime() === yesterday.getTime()) {
      return 'Hôm qua'; 
    } else if (diffDays > 0 && diffDays <= 7) {
      return 'Tuần trước'; 
    } else {
      return date.toLocaleDateString('vi-VN', { year: '2-digit', month: '2-digit', day: '2-digit' });
    }
  }


  selectMail(mail: Mail) {
    this.selectedForView = mail.id;
    const mailToUpdate = this.mails.find(m => m.id === mail.id);
    if (mailToUpdate) {
      mailToUpdate.isRead = true;
      this.filteredMails = [...this.mails];
    }
  }

  isSelected(mailId: string): boolean {
    return this.selectedMails.has(mailId);
  }

  toggleSelectMail(mailId: string) {
    if (this.selectedMails.has(mailId)) {
      this.selectedMails.delete(mailId);
    } else {
      this.selectedMails.add(mailId);
    }
  }

  async markMails(event: Event) {
    if (this.selectedMails.size === 0) return;

    const popover = await this.popoverController.create({
      component: MarkMailPopoverComponent, 
      event: event,
      translucent: true,
      side: 'top', 
      alignment: 'start',
      cssClass: 'edit-footer-popover' 
    });

    await popover.present();

    const { data } = await popover.onDidDismiss();
    if (data && data.action) {
      this.handleMarkAction(data.action);
    }
  }

  async moveMails(event: Event) {
    if (this.selectedMails.size === 0) return;

    const popover = await this.popoverController.create({
      component: MoveMailPopoverComponent, 
      event: event,
      translucent: true,
      side: 'top', 
      alignment: 'end',
      cssClass: 'edit-footer-popover',
      componentProps: {
        currentFolder: 'all' // Truyền thư mục hiện tại là 'all'
      }
    });

    await popover.present();
    
    const { data } = await popover.onDidDismiss();
    if (data && data.folder) {
      this.handleMoveAction(data.folder);
    }
  }

  private handleMarkAction(action: string) {
    if (action === 'readUnread') {
      const hasUnread = this.mails.some(mail => this.selectedMails.has(mail.id) && !mail.isRead);
      const targetIsRead = hasUnread ? true : false; 
      
      this.mails.forEach(mail => {
        if (this.selectedMails.has(mail.id)) {
          mail.isRead = targetIsRead; 
        }
      });
    } else if (action === 'trash') {
       this.mails = this.mails.filter(mail => !this.selectedMails.has(mail.id));
    } else if (action === 'flag') {
        const hasUnflagged = this.mails.some(mail => this.selectedMails.has(mail.id) && !mail.isFlagged);
        const targetIsFlagged = hasUnflagged ? true : false;
        
        this.mails.forEach(mail => {
          if (this.selectedMails.has(mail.id)) {
            mail.isFlagged = targetIsFlagged;
          }
        });
    }
    
    this.filteredMails = [...this.mails]; 
    this.selectedMails.clear();
    this.isEditMode = false;
  }

  private handleMoveAction(folder: string) {
    this.mails = this.mails.filter(mail => !this.selectedMails.has(mail.id));
    
    this.filteredMails = [...this.mails];
    this.selectedMails.clear();
    this.isEditMode = false;
  }


  composeMail() {
    this.router.navigate(['/compose']);
  }
}
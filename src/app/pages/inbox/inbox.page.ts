import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, DatePipe, SlicePipe } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, PopoverController } from '@ionic/angular'; 
import { MarkMailPopoverComponent } from './mark-mail-popover.component'; 
import { MoveMailPopoverComponent } from './move-mail-popover.component'; 


interface Mail {
// ... (giữ nguyên Mail interface)
  id: string;
  sender: string;
  subject: string;
  body: string;
  date: Date;
  isRead: boolean;
  isFlagged: boolean; 
}

@Component({
// ... (giữ nguyên component metadata)
  selector: 'app-inbox',
  templateUrl: './inbox.page.html',
  styleUrls: ['./inbox.page.scss'],
  standalone: true,
  imports: [
    IonicModule, 
    CommonModule, 
    FormsModule, 
    NgFor, 
    // DatePipe, // Đã loại bỏ
    SlicePipe, 
    // MarkMailPopoverComponent, // Đã loại bỏ
    // MoveMailPopoverComponent // Đã loại bỏ
  ]
})
export class InboxPage implements OnInit {
// ... (giữ nguyên properties và methods khác)
  isEditMode: boolean = false;
  searchQuery: string = '';
  selectedMails: Set<string> = new Set();
  selectedForView: string | null = null;
  
  mails: Mail[] = [
    {
      id: '1',
      sender: 'Lan@embe.com',
      subject: 'Gửi bản hợp đồng',
      body: 'Kính thưa ban quản trị hệ thống công ty tôi là fanclub của công ty chính hiệu...',
      date: new Date('2025-01-15T10:00:00'), // Hôm nay (Giả định)
      isRead: false,
      isFlagged: false 
    },
    {
      id: '2',
      sender: 'dautroc@tu.com',
      subject: 'Bản gửi từ trong chúa',
      body: 'Aí muốn đi tu thì lịch hẹn hộ tôi, trong chúa rất yên tĩnh và không phải làm việc...',
      date: new Date('2025-01-14T09:30:00'), // Hôm qua (Giả định)
      isRead: false,
      isFlagged: true 
    },
    {
      id: '3',
      sender: 'Quynh Dô',
      subject: 'Thư gửi đi nhề',
      body: 'Đây là nội dung của thư gửi đi',
      date: new Date('2025-01-13T15:45:00'), // 2 ngày trước (Giả định: Tuần trước)
      isRead: true,
      isFlagged: false 
    },
    {
      id: '4',
      sender: 'Admin@mail.com',
      subject: 'Thông báo quan trọng',
      body: 'Hệ thống sẽ bảo trì vào cuối tuần...',
      date: new Date('2025-01-12T08:00:00'), // 3 ngày trước (Giả định: Tuần trước)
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

  /**
   * Phương thức lấy chữ cái đầu tiên của người gửi cho Avatar
   * @param sender Tên người gửi
   * @returns Chữ cái đầu tiên (viết hoa)
   */
  getAvatarText(sender: string): string {
    return sender.charAt(0).toUpperCase();
  }
  
  /**
   * Phương thức tính toán thời gian tương đối (Hôm nay, Hôm qua, Tuần trước)
   * Giả định ngày hiện tại là 2025-01-15
   * @param mailDate Ngày gửi thư
   * @returns Chuỗi thời gian tương đối
   */
  getRelativeTime(mailDate: Date): string {
    // Ngày hiện tại được giả định là 2025-01-15
    const now = new Date('2025-01-15T12:00:00'); 
    const date = new Date(mailDate);

    // Chuẩn hóa ngày hiện tại và ngày gửi mail về 00:00:00 để so sánh ngày
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const mailDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    // Tính toán ngày hôm qua
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    
    // Tính toán số ngày chênh lệch
    const diffTime = today.getTime() - mailDay.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Lấy giờ:phút hiện tại (Ví dụ: 10:30)
    const shortTime = date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    if (mailDay.getTime() === today.getTime()) {
      // 1. Hôm nay
      return shortTime; 
    } else if (mailDay.getTime() === yesterday.getTime()) {
      // 2. Hôm qua
      return 'Hôm qua'; 
    } else if (diffDays > 0 && diffDays <= 7) {
      // 3. Trong tuần (từ 2 đến 7 ngày trước)
      return 'Tuần trước'; 
    } else {
      // 4. Ngày đầy đủ cho các trường hợp còn lại
      // Lấy ngày tháng năm rút gọn: 01/12/25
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
      // THÊM componentProps ĐỂ TRUYỀN THƯ MỤC HIỆN TẠI
      componentProps: {
        currentFolder: 'inbox' 
      }
    });

    await popover.present();
    
    const { data } = await popover.onDidDismiss();
    if (data && data.folder) {
      this.handleMoveAction(data.folder);
    }
  }

  private handleMarkAction(action: string) {
// ... (giữ nguyên handleMarkAction)
    console.log(`Đã chọn hành động Đánh dấu: ${action} cho ${this.selectedMails.size} thư.`);
    
    if (action === 'readUnread') {
      const hasUnread = this.mails.some(mail => 
        this.selectedMails.has(mail.id) && !mail.isRead
      );
      const targetIsRead = hasUnread ? true : false; 
      
      this.mails.forEach(mail => {
        if (this.selectedMails.has(mail.id)) {
          mail.isRead = targetIsRead; 
        }
      });
      console.log(`Đánh dấu là ${targetIsRead ? 'Đã đọc' : 'Chưa đọc'} thành công.`);
      
    } else if (action === 'trash') {
       this.mails = this.mails.filter(mail => !this.selectedMails.has(mail.id));
       console.log('Di chuyển vào thùng rác thành công.');
       
    } else if (action === 'flag') {
        const hasUnflagged = this.mails.some(mail => 
          this.selectedMails.has(mail.id) && !mail.isFlagged
        );
        
        const targetIsFlagged = hasUnflagged ? true : false;
        
        this.mails.forEach(mail => {
          if (this.selectedMails.has(mail.id)) {
            mail.isFlagged = targetIsFlagged;
          }
        });
        console.log(`Đánh dấu thư (Gắn cờ) thành công: ${targetIsFlagged ? 'Đã gắn cờ' : 'Đã bỏ cờ'}.`);
    }
    
    this.filteredMails = [...this.mails]; 
    this.selectedMails.clear();
    this.isEditMode = false;
  }

  private handleMoveAction(folder: string) {
    console.log(`Đã chọn thư mục Di chuyển: ${folder} cho ${this.selectedMails.size} thư.`);
    
    this.mails = this.mails.filter(mail => !this.selectedMails.has(mail.id));
    
    console.log(`Đã di chuyển thư đến thư mục: ${folder}`);
    this.filteredMails = [...this.mails];
    this.selectedMails.clear();
    this.isEditMode = false;
  }


  composeMail() {
    this.router.navigate(['/compose']);
  }
}
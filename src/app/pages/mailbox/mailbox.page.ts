import { Component, HostListener } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-mailbox',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  templateUrl: './mailbox.page.html',
  styleUrls: ['./mailbox.page.scss']
})
export class MailboxPage {

  isAdmin = true;

  isCreateFolderOpen = false;
  folderName = '';
  isChild = false;
  parentId: string | null = null;

  folders: any[] = [];

  // === Popover cha (3 chấm) ===
  isOpen = false;
  popoverEvent: any;
  popoverFolder: any;

  // === Popover con (Di chuyển) ===
  isMovePopoverOpen = false;
  movePopoverEvent: any;
  foldersList = [
    { name: 'Tất cả thư', icon: 'mail-outline' },
    { name: 'Hộp thư đến', icon: 'mail-outline' },
    { name: 'Đã gửi', icon: 'send-outline' },
    { name: 'Thư nháp', icon: 'document-text-outline' },
  ];

  constructor(private cdr: ChangeDetectorRef) { }

  // === Folder ===
  openCreateFolder() { this.isCreateFolderOpen = true; }
  closeCreateFolder() {
    this.isCreateFolderOpen = false;
    this.folderName = '';
    this.isChild = false;
    this.parentId = null;
  }

  createFolder() {
    if (!this.folderName.trim()) return;

    const newFolder = {
      id: Date.now().toString(),
      name: this.folderName,
      children: [],
      expanded: false,
      hover: false,
      isEditing: true  // bật edit ngay khi tạo
    };

    if (this.isChild && this.parentId) {
      const parent = this.folders.find(f => f.id === this.parentId);
      if (parent) {
        parent.children.push(newFolder);
        parent.expanded = true; // mở parent để nhìn thấy con
      }
    } else {
      this.folders.push(newFolder);
    }

    this.closeCreateFolder();

    // ép Angular detect thay đổi để input hiện ngay
    setTimeout(() => this.cdr.detectChanges(), 10);
  }

  toggleFolder(folder: any) {
    folder.expanded = !folder.expanded;
  }

  // === Popover cha ===
  openPopover(ev: any, folder: any) {
    ev.stopPropagation();
    this.popoverFolder = folder;
    this.popoverEvent = ev;
    this.isOpen = true;
  }

  renameFolder() {
    if (!this.popoverFolder) return;

    this.popoverFolder.isEditing = true;

    // Ép Angular render input
    setTimeout(() => {
      this.cdr.detectChanges();

      // Focus vào input mới tạo
      const el = document.getElementById(`folder-input-${this.popoverFolder.id}`) as HTMLInputElement;
      if (el) el.focus();
    }, 10);

    // KHÔNG closePopover ngay
  }


  finishRename(folder: any) {
    if (!folder.name.trim()) folder.name = "Thư mục không tên";
    folder.isEditing = false;
  }

  deleteFolder() {
    if (!this.popoverFolder) return;

    const idx = this.folders.indexOf(this.popoverFolder);
    if (idx > -1) this.folders.splice(idx, 1);

    this.folders.forEach(f => {
      const childIndex = f.children.findIndex((c: any) => c === this.popoverFolder);
      if (childIndex > -1) f.children.splice(childIndex, 1);
    });

    this.closePopover();
  }

  // === Popover con (Di chuyển) ===
  openMovePopover(ev: any) {
    ev.stopPropagation();
    this.isMovePopoverOpen = true;
    this.movePopoverEvent = ev;
  }

  selectMoveFolder(folder: any) {
    alert(`Di chuyển "${this.popoverFolder.name}" đến "${folder.name}"`);
    this.isMovePopoverOpen = false;
    this.closePopover();
  }

  // === Helpers ===
  closePopover() {
    this.isOpen = false;
    this.popoverFolder = null;
  }

  // === Click ngoài page đóng popover ===
  @HostListener('document:click', ['$event'])
  onPageClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.popover-menu') && this.isOpen) {
      this.closePopover();
    }
    if (!target.closest('.move-popover') && this.isMovePopoverOpen) {
      this.isMovePopoverOpen = false;
    }
  }
}

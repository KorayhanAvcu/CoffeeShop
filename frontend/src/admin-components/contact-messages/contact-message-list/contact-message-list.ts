import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ContactMessage } from '../../../models/contact-message';
import { ContactMessageService } from '../../../services/contact-message-service';

@Component({
  imports: [DatePipe],
  selector: 'app-contact-message-list',
  styleUrl: './contact-message-list.css',
  templateUrl: './contact-message-list.html',
})
export class ContactMessageList implements OnInit {
  private contactMessageService = inject(ContactMessageService);

  items = signal<ContactMessage[]>([]);
  unreadCount = computed(() => this.items().filter((m) => !m.isRead).length);

  ngOnInit() {
    this.contactMessageService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  // Okundu/okunmadı arasında geçiş yapar
  toggleRead(item: ContactMessage) {
    const isRead = !item.isRead;
    this.contactMessageService.setRead(item.id, isRead).subscribe({
      next: () =>
        this.items.update((list) => list.map((m) => (m.id === item.id ? { ...m, isRead } : m))),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }

  delete(item: ContactMessage) {
    if (!confirm(`"${item.subject}" mesajı silinsin mi?`)) {
      return;
    }
    this.contactMessageService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((m) => m.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

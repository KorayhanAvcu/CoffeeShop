import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactInfo } from '../../models/contact-info';
import { ContactInfoService } from '../../services/contact-info-service';
import { ContactMessageService } from '../../services/contact-message-service';

@Component({
  imports: [FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact implements OnInit {
  private contactInfoService = inject(ContactInfoService);
  private contactMessageService = inject(ContactMessageService);

  info = signal<ContactInfo | null>(null);

  form = { name: '', email: '', subject: '', message: '' };
  sending = signal(false);
  message = signal('');
  success = signal(false);

  ngOnInit() {
    this.contactInfoService.getAll().subscribe({
      next: (response) => this.info.set(response[0] ?? null),
      error: (err) => console.log(err),
    });
  }

  send() {
    this.sending.set(true);
    this.message.set('');
    this.contactMessageService.create(this.form).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set('Mesajınız alındı, en kısa sürede dönüş yapacağız.');
        this.form = { name: '', email: '', subject: '', message: '' };
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.success.set(false);
        this.message.set('Mesaj gönderilemedi. Bilgileri kontrol edip tekrar dene.');
        this.sending.set(false);
      },
    });
  }
}

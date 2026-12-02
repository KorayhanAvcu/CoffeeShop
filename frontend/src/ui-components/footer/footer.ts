import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactInfo } from '../../models/contact-info';
import { OpenHour } from '../../models/open-hour';
import { ContactInfoService } from '../../services/contact-info-service';
import { OpenHourService } from '../../services/open-hour-service';
import { SubscriberService } from '../../services/subscriber-service';

@Component({
  imports: [FormsModule],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer implements OnInit {
  private contactInfoService = inject(ContactInfoService);
  private openHourService = inject(OpenHourService);
  private subscriberService = inject(SubscriberService);

  // İletişim bilgisi tek kayıttır: listenin ilk elemanı
  info = signal<ContactInfo | null>(null);
  hours = signal<OpenHour[]>([]);

  email = '';
  sending = signal(false);
  message = signal('');
  success = signal(false);

  ngOnInit() {
    this.contactInfoService.getAll().subscribe({
      next: (response) => this.info.set(response[0] ?? null),
      error: (err) => console.log(err),
    });
    this.openHourService.getAll().subscribe({
      next: (response) => this.hours.set(response),
      error: (err) => console.log(err),
    });
  }

  subscribe() {
    this.sending.set(true);
    this.message.set('');
    this.subscriberService.create({ email: this.email }).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set('Bültene kaydoldunuz, teşekkürler!');
        this.email = '';
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.success.set(false);
        // Backend düz metin (ör. "Bu e-posta zaten kayıtlı") ya da doğrulama nesnesi döndürebilir
        this.message.set(
          typeof err.error === 'string' && err.error
            ? err.error
            : 'Kayıt yapılamadı. E-posta adresini kontrol edip tekrar dene.',
        );
        this.sending.set(false);
      },
    });
  }
}

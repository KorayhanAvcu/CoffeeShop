import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Offer } from '../../models/offer';
import { OfferService } from '../../services/offer-service';
import { ReservationService } from '../../services/reservation-service';

@Component({
  imports: [FormsModule],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  private offerService = inject(OfferService);
  private reservationService = inject(ReservationService);

  offers = signal<Offer[]>([]);
  // Rezervasyon bölümünde gösterilmesi istenen teklif
  offer = computed(() => this.offers().find((o) => o.placement === 'Reservation'));

  today = new Date().toISOString().slice(0, 10);
  persons = [1, 2, 3, 4, 5, 6, 7, 8];

  form = { name: '', email: '', date: '', time: '', personCount: 2 };
  sending = signal(false);
  message = signal('');
  success = signal(false);

  ngOnInit() {
    this.offerService.getAll().subscribe({
      next: (response) => this.offers.set(response),
      error: (err) => console.log(err),
    });
  }

  send() {
    this.sending.set(true);
    this.message.set('');
    this.reservationService.create(this.form).subscribe({
      next: () => {
        this.success.set(true);
        this.message.set('Rezervasyonunuz alındı. Onay için sizinle iletişime geçeceğiz.');
        this.form = { name: '', email: '', date: '', time: '', personCount: 2 };
        this.sending.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.success.set(false);
        this.message.set(
          typeof err.error === 'string' && err.error
            ? err.error
            : 'Rezervasyon yapılamadı. Bilgileri kontrol edip tekrar dene.',
        );
        this.sending.set(false);
      },
    });
  }
}

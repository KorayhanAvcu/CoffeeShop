import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-reservation-list',
  styleUrl: './reservation-list.css',
  templateUrl: './reservation-list.html',
})
export class ReservationList implements OnInit {
  private reservationService = inject(ReservationService);

  items = signal<Reservation[]>([]);

  ngOnInit() {
    this.reservationService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Reservation) {
    if (!confirm(`"${item.name}" rezervasyonu silinsin mi?`)) {
      return;
    }
    this.reservationService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((r) => r.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-reservation-update',
  styleUrl: './reservation-update.css',
  templateUrl: './reservation-update.html',
})
export class ReservationUpdate implements OnInit {
  private reservationService = inject(ReservationService);
  private router = inject(Router);

  // Backend'in kabul ettiği durumlar (ReservationStatus)
  statuses = ['Bekliyor', 'Onaylandı', 'İptal'];

  reservation: Reservation = {
    id: 0,
    name: '',
    email: '',
    date: '',
    time: '',
    personCount: 1,
    status: 'Bekliyor',
    createdAt: '',
  };

  ngOnInit() {
    const rowData = history.state?.data as Reservation | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/reservations']);
      return;
    }
    this.reservation = { ...rowData, time: rowData.time.slice(0, 5) }; // <input type="time"> HH:mm ister
  }

  update() {
    this.reservationService.update(this.reservation).subscribe({
      next: () => this.router.navigate(['/admin/reservations']),
      error: (err) => console.log(err),
    });
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-reservation-update',
  styleUrl: './reservation-update.css',
  templateUrl: './reservation-update.html',
})
export class ReservationUpdate implements OnInit {
  private reservationService = inject(ReservationService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  // Backend'in kabul ettiği durumlar (ReservationStatus)
  statuses = ['Bekliyor', 'Onaylandı', 'İptal'];

  updateForm = this.fb.group({
    id: 0,
    name: ['', Validators.required],
    email: ['', Validators.required],
    date: ['', Validators.required],
    time: ['', Validators.required],
    personCount: [1, Validators.required],
    status: ['Bekliyor', Validators.required],
    createdAt: '',
  });

  ngOnInit() {
    const rowData = history.state?.data as Reservation | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/reservations']);
      return;
    }
    this.updateForm.patchValue({ ...rowData, time: rowData.time.slice(0, 5) }); // <input type="time"> HH:mm ister
  }

  update() {
    this.reservationService.update(this.updateForm.getRawValue() as Reservation).subscribe({
      next: () => this.router.navigate(['/admin/reservations']),
      error: (err) => console.log(err),
    });
  }
}

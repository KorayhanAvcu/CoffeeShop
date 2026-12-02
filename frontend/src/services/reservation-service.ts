import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Reservation } from '../models/reservation';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/reservations/';

  getAll() {
    return this.http.get<Reservation[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Reservation>(this.baseUrl + id);
  }

  // Ziyaretçi rezervasyon formundan gönderir (durum backend'de "Bekliyor" olur)
  create(model: { name: string; email: string; date: string; time: string; personCount: number }) {
    // Backend düz metin döndürüyor ("Rezervasyonunuz alındı.")
    return this.http.post(this.baseUrl, model, { responseType: 'text' });
  }

  update(model: Reservation) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

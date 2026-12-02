import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Offer } from '../models/offer';

@Injectable({ providedIn: 'root' })
export class OfferService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/offers/';

  getAll() {
    return this.http.get<Offer[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Offer>(this.baseUrl + id);
  }

  create(model: Offer) {
    return this.http.post<Offer>(this.baseUrl, model);
  }

  update(model: Offer) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

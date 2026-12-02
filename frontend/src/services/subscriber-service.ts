import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Subscriber } from '../models/subscriber';

@Injectable({ providedIn: 'root' })
export class SubscriberService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/subscribers/';

  getAll() {
    return this.http.get<Subscriber[]>(this.baseUrl);
  }

  // Ziyaretçi bülten formundan gönderir, yalnızca e-posta yeter
  create(model: { email: string }) {
    // Backend düz metin döndürüyor ("Bültene kaydoldunuz."): JSON olarak ayrıştırmaya çalışma
    return this.http.post(this.baseUrl, model, { responseType: 'text' });
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContactMessage } from '../models/contact-message';

@Injectable({ providedIn: 'root' })
export class ContactMessageService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/contactmessages/';

  getAll() {
    return this.http.get<ContactMessage[]>(this.baseUrl);
  }

  // Ziyaretçi iletişim formundan gönderir
  create(model: { name: string; email: string; subject: string; message: string }) {
    // Backend düz metin döndürüyor ("Mesajınız alındı.")
    return this.http.post(this.baseUrl, model, { responseType: 'text' });
  }

  // Admin yalnızca okundu bilgisini değiştirir
  setRead(id: number, isRead: boolean) {
    return this.http.put<void>(this.baseUrl, { id, isRead });
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

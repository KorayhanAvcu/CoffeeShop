import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContactInfo } from '../models/contact-info';

@Injectable({ providedIn: 'root' })
export class ContactInfoService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/contactinfos/';

  getAll() {
    return this.http.get<ContactInfo[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<ContactInfo>(this.baseUrl + id);
  }

  create(model: ContactInfo) {
    return this.http.post<ContactInfo>(this.baseUrl, model);
  }

  update(model: ContactInfo) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

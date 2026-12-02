import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ServiceItem } from '../models/service-item';

@Injectable({ providedIn: 'root' })
export class ServiceItemService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/serviceitems/';

  getAll() {
    return this.http.get<ServiceItem[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<ServiceItem>(this.baseUrl + id);
  }

  create(model: ServiceItem) {
    return this.http.post<ServiceItem>(this.baseUrl, model);
  }

  update(model: ServiceItem) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

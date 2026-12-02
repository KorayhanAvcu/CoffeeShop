import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { OpenHour } from '../models/open-hour';

@Injectable({ providedIn: 'root' })
export class OpenHourService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/openhours/';

  getAll() {
    return this.http.get<OpenHour[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<OpenHour>(this.baseUrl + id);
  }

  create(model: OpenHour) {
    return this.http.post<OpenHour>(this.baseUrl, model);
  }

  update(model: OpenHour) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

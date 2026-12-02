import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Banner } from '../models/banner';

@Injectable({ providedIn: 'root' })
export class BannerService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/banners/';

  getAll() {
    return this.http.get<Banner[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Banner>(this.baseUrl + id);
  }

  create(model: Banner) {
    return this.http.post<Banner>(this.baseUrl, model);
  }

  update(model: Banner) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

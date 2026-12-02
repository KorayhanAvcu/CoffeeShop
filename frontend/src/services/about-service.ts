import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { About } from '../models/about';

@Injectable({ providedIn: 'root' })
export class AboutService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/abouts/';

  getAll() {
    return this.http.get<About[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<About>(this.baseUrl + id);
  }

  create(model: About) {
    return this.http.post<About>(this.baseUrl, model);
  }

  update(model: About) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

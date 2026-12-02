import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Testimonial } from '../models/testimonial';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/testimonials/';

  getAll() {
    return this.http.get<Testimonial[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Testimonial>(this.baseUrl + id);
  }

  create(model: Testimonial) {
    return this.http.post<Testimonial>(this.baseUrl, model);
  }

  update(model: Testimonial) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

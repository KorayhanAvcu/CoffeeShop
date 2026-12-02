import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Category } from '../models/category';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);

  baseUrl = 'https://localhost:7000/api/categories/';

  getAll() {
    return this.http.get<Category[]>(this.baseUrl);
  }

  getById(id: number) {
    return this.http.get<Category>(this.baseUrl + id);
  }

  create(model: Category) {
    return this.http.post<Category>(this.baseUrl, model);
  }

  update(model: Category) {
    return this.http.put<void>(this.baseUrl, model);
  }

  delete(id: number) {
    return this.http.delete<void>(this.baseUrl + id);
  }
}

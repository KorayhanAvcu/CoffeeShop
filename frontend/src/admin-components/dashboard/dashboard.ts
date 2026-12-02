import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/category';
import { Product } from '../../models/product';
import { CategoryService } from '../../services/category-service';
import { ProductService } from '../../services/product-service';
import { tl } from '../../utils/format';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  tl = tl;
  userName = localStorage.getItem('userName') ?? '';

  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);

  greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 6) return 'İyi geceler';
    if (hour < 12) return 'Günaydın';
    if (hour < 18) return 'İyi günler';
    return 'İyi akşamlar';
  })();

  averagePrice = computed(() => {
    const list = this.products();
    return list.length ? list.reduce((sum, p) => sum + p.price, 0) / list.length : 0;
  });

  mostExpensive = computed(() =>
    this.products().reduce<Product | null>((max, p) => (!max || p.price > max.price ? p : max), null),
  );

  // Her kategoride kaç ürün var? (çubuk grafik için)
  byCategory = computed(() => {
    const products = this.products();
    const rows = this.categories().map((c) => ({
      name: c.name,
      count: products.filter((p) => p.categoryId === c.id).length,
    }));
    const max = Math.max(1, ...rows.map((r) => r.count));
    return rows.map((r) => ({ ...r, percent: (r.count / max) * 100 }));
  });

  latest = computed(() => [...this.products()].sort((a, b) => b.id - a.id).slice(0, 5));

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
    this.productService.getAll().subscribe({
      next: (response) => this.products.set(response),
      error: (err) => console.log(err),
    });
  }
}

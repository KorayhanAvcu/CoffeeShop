import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Category } from '../../models/category';
import { Product } from '../../models/product';
import { CategoryService } from '../../services/category-service';
import { ProductService } from '../../services/product-service';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu implements OnInit {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);

  // Menü rozeti küçük bir daire: kuruşsuz kısa fiyat (₺100)
  lira = (value: number) =>
    value.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 });
  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);

  // Her kategori için ürün listesi; ürünü olmayan kategori gösterilmez
  groups = computed(() =>
    this.categories()
      .map((c) => ({ category: c, items: this.products().filter((p) => p.categoryId === c.id) }))
      .filter((g) => g.items.length > 0),
  );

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

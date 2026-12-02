import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product-service';
import { tl } from '../../../utils/format';

@Component({
  imports: [RouterLink],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList implements OnInit {
  private productService = inject(ProductService);

  tl = tl;
  products = signal<Product[]>([]);
  search = signal('');

  // Arama kutusuna yazılana göre süzülmüş liste (products ya da search değişince kendiliğinden yenilenir)
  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.products().filter(
      (p) => p.name.toLowerCase().includes(term) || p.categoryName.toLowerCase().includes(term),
    );
  });

  ngOnInit() {
    this.productService.getAll().subscribe({
      next: (response) => this.products.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Product) {
    if (!confirm(`"${item.name}" silinsin mi?`)) {
      return;
    }
    this.productService.delete(item.id).subscribe({
      next: () => this.products.update((list) => list.filter((p) => p.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

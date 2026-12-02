
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { Product } from '../../../models/product';
import { CategoryService } from '../../../services/category-service';
import { ProductService } from '../../../services/product-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-product-create',
  styleUrl: './product-create.css',
  templateUrl: './product-create.html',
})
export class ProductCreate implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);

  categories = signal<Category[]>([]);

  product: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    imageUrl: '',
    categoryId: 0,
    categoryName: '',
  };

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
  }

  create() {
    this.productService.create(this.product).subscribe({
      next: () => this.router.navigate(['/admin/products']),
      error: (err) => console.log(err),
    });
  }
}


import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { Product } from '../../../models/product';
import { CategoryService } from '../../../services/category-service';
import { ProductService } from '../../../services/product-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-product-create',
  styleUrl: './product-create.css',
  templateUrl: './product-create.html',
})
export class ProductCreate implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  categories = signal<Category[]>([]);

  createForm = this.fb.group({
    id: 0,
    name: ['', Validators.required],
    description: '',
    price: [0, Validators.required],
    imageUrl: '',
    categoryId: [0, Validators.min(1)],
    categoryName: '',
  });

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
  }

  create() {
    this.productService.create(this.createForm.getRawValue() as Product).subscribe({
      next: () => this.router.navigate(['/admin/products']),
      error: (err) => console.log(err),
    });
  }
}

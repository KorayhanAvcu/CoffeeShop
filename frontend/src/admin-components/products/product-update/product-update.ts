import { Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { Product } from '../../../models/product';
import { CategoryService } from '../../../services/category-service';
import { ProductService } from '../../../services/product-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-product-update',
  styleUrl: './product-update.css',
  templateUrl: './product-update.html',
})
export class ProductUpdate implements OnInit {
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  categories = signal<Category[]>([]);

  updateForm = this.fb.group({
    id: 0,
    name: ['', Validators.required],
    description: '',
    price: [0, Validators.required],
    imageUrl: '',
    categoryId: [0, Validators.min(1)],
    categoryName: '',
  });

  ngOnInit() {
    const rowData = history.state?.data as Product | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/products']);
      return;
    }
    this.updateForm.patchValue(rowData);

    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
  }

  update() {
    this.productService.update(this.updateForm.getRawValue() as Product).subscribe({
      next: () => this.router.navigate(['/admin/products']),
      error: (err) => console.log(err),
    });
  }
}

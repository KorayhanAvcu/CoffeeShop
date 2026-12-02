import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-category-create',
  styleUrl: './category-create.css',
  templateUrl: './category-create.html',
})
export class CategoryCreate {
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, name: ['', Validators.required]});

  create() {
    this.categoryService.create(this.createForm.getRawValue() as Category).subscribe({
      next: () => this.router.navigate(['/admin/categories']),
      error: (err) => console.log(err),
    });
  }
}

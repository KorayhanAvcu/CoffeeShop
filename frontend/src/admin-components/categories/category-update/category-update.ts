import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-category-update',
  styleUrl: './category-update.css',
  templateUrl: './category-update.html',
})
export class CategoryUpdate implements OnInit {
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, name: ['', Validators.required]});

  ngOnInit() {
    const rowData = history.state?.data as Category | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/categories']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.categoryService.update(this.updateForm.getRawValue() as Category).subscribe({
      next: () => this.router.navigate(['/admin/categories']),
      error: (err) => console.log(err),
    });
  }
}

import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-category-create',
  styleUrl: './category-create.css',
  templateUrl: './category-create.html',
})
export class CategoryCreate {
  private categoryService = inject(CategoryService);
  private router = inject(Router);

  category: Category = { id: 0, name: '' };

  create() {
    this.categoryService.create(this.category).subscribe({
      next: () => this.router.navigate(['/admin/categories']),
      error: (err) => console.log(err),
    });
  }
}

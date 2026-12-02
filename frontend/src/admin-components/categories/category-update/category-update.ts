import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-category-update',
  styleUrl: './category-update.css',
  templateUrl: './category-update.html',
})
export class CategoryUpdate implements OnInit {
  private categoryService = inject(CategoryService);
  private router = inject(Router);

  category: Category = { id: 0, name: '' };

  ngOnInit() {
    const rowData = history.state?.data as Category | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/categories']);
      return;
    }
    this.category = { ...rowData }; // kopya üzerinde çalış
  }

  update() {
    this.categoryService.update(this.category).subscribe({
      next: () => this.router.navigate(['/admin/categories']),
      error: (err) => console.log(err),
    });
  }
}

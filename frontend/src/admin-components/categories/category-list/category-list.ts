import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../../models/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  imports: [RouterLink],
  selector: 'app-category-list',
  styleUrl: './category-list.css',
  templateUrl: './category-list.html',
})
export class CategoryList implements OnInit {
  private categoryService = inject(CategoryService);

  categories = signal<Category[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.categories().filter((c) => c.name.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.categoryService.getAll().subscribe({
      next: (response) => this.categories.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Category) {
    if (!confirm(`"${item.name}" silinsin mi?`)) {
      return;
    }
    this.categoryService.delete(item.id).subscribe({
      next: () => {
        // Sayfayı yenilemeden, silineni listeden çıkar
        this.categories.update((list) => list.filter((c) => c.id !== item.id));
      },
      error: (err: HttpErrorResponse) => {
        // 400: API'nin açıklaması (örneğin kategoriye bağlı ürün var)
        if (err.status === 400) alert(err.error);
        console.log(err);
      },
    });
  }
}

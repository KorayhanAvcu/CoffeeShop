import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { About } from '../../../models/about';
import { AboutService } from '../../../services/about-service';

@Component({
  imports: [RouterLink],
  selector: 'app-about-list',
  styleUrl: './about-list.css',
  templateUrl: './about-list.html',
})
export class AboutList implements OnInit {
  private aboutService = inject(AboutService);

  items = signal<About[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.items().filter((i) => i.title.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.aboutService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: About) {
    if (!confirm(`"${item.title}" silinsin mi?`)) {
      return;
    }
    this.aboutService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Banner } from '../../../models/banner';
import { BannerService } from '../../../services/banner-service';

@Component({
  imports: [RouterLink],
  selector: 'app-banner-list',
  styleUrl: './banner-list.css',
  templateUrl: './banner-list.html',
})
export class BannerList implements OnInit {
  private bannerService = inject(BannerService);

  items = signal<Banner[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.items().filter((i) => i.title.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.bannerService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Banner) {
    if (!confirm(`"${item.title}" silinsin mi?`)) {
      return;
    }
    this.bannerService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

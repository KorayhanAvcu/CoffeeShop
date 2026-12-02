import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceItem } from '../../../models/service-item';
import { ServiceItemService } from '../../../services/service-item-service';

@Component({
  imports: [RouterLink],
  selector: 'app-service-item-list',
  styleUrl: './service-item-list.css',
  templateUrl: './service-item-list.html',
})
export class ServiceItemList implements OnInit {
  private serviceItemService = inject(ServiceItemService);

  items = signal<ServiceItem[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.items().filter((i) => i.title.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.serviceItemService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: ServiceItem) {
    if (!confirm(`"${item.title}" silinsin mi?`)) {
      return;
    }
    this.serviceItemService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

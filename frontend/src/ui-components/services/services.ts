import { Component, inject, OnInit, signal } from '@angular/core';
import { ServiceItem } from '../../models/service-item';
import { ServiceItemService } from '../../services/service-item-service';

@Component({
  imports: [],
  selector: 'app-services',
  styleUrl: './services.css',
  templateUrl: './services.html',
})
export class Services implements OnInit {
  private serviceItemService = inject(ServiceItemService);

  items = signal<ServiceItem[]>([]);

  ngOnInit() {
    this.serviceItemService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }
}

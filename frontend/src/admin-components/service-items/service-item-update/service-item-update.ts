import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceItem } from '../../../models/service-item';
import { ServiceItemService } from '../../../services/service-item-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-service-item-update',
  styleUrl: './service-item-update.css',
  templateUrl: './service-item-update.html',
})
export class ServiceItemUpdate implements OnInit {
  private serviceItemService = inject(ServiceItemService);
  private router = inject(Router);

  serviceItem: ServiceItem = { id: 0, title: '', description: '', icon: '', imageUrl: '' };

  ngOnInit() {
    const rowData = history.state?.data as ServiceItem | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/service-items']);
      return;
    }
    this.serviceItem = { ...rowData }; // kopya üzerinde çalış
  }

  update() {
    this.serviceItemService.update(this.serviceItem).subscribe({
      next: () => this.router.navigate(['/admin/service-items']),
      error: (err) => console.log(err),
    });
  }
}

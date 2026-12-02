import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceItem } from '../../../models/service-item';
import { ServiceItemService } from '../../../services/service-item-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-service-item-create',
  styleUrl: './service-item-create.css',
  templateUrl: './service-item-create.html',
})
export class ServiceItemCreate {
  private serviceItemService = inject(ServiceItemService);
  private router = inject(Router);

  serviceItem: ServiceItem = { id: 0, title: '', description: '', icon: '', imageUrl: '' };

  create() {
    this.serviceItemService.create(this.serviceItem).subscribe({
      next: () => this.router.navigate(['/admin/service-items']),
      error: (err) => console.log(err),
    });
  }
}

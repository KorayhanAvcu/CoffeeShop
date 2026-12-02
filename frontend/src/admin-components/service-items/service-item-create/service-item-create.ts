import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceItem } from '../../../models/service-item';
import { ServiceItemService } from '../../../services/service-item-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-service-item-create',
  styleUrl: './service-item-create.css',
  templateUrl: './service-item-create.html',
})
export class ServiceItemCreate {
  private serviceItemService = inject(ServiceItemService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, title: ['', Validators.required], description: ['', Validators.required], icon: '', imageUrl: ['', Validators.required]});

  create() {
    this.serviceItemService.create(this.createForm.getRawValue() as ServiceItem).subscribe({
      next: () => this.router.navigate(['/admin/service-items']),
      error: (err) => console.log(err),
    });
  }
}

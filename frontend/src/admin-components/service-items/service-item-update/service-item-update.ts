import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceItem } from '../../../models/service-item';
import { ServiceItemService } from '../../../services/service-item-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-service-item-update',
  styleUrl: './service-item-update.css',
  templateUrl: './service-item-update.html',
})
export class ServiceItemUpdate implements OnInit {
  private serviceItemService = inject(ServiceItemService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, title: ['', Validators.required], description: ['', Validators.required], icon: '', imageUrl: ['', Validators.required]});

  ngOnInit() {
    const rowData = history.state?.data as ServiceItem | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/service-items']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.serviceItemService.update(this.updateForm.getRawValue() as ServiceItem).subscribe({
      next: () => this.router.navigate(['/admin/service-items']),
      error: (err) => console.log(err),
    });
  }
}

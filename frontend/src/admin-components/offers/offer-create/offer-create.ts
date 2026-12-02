import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Offer } from '../../../models/offer';
import { OfferService } from '../../../services/offer-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-offer-create',
  styleUrl: './offer-create.css',
  templateUrl: './offer-create.html',
})
export class OfferCreate {
  private offerService = inject(OfferService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, discountText: ['', Validators.required], title: ['', Validators.required], description: '', placement: ['Home', Validators.required]});

  create() {
    this.offerService.create(this.createForm.getRawValue() as Offer).subscribe({
      next: () => this.router.navigate(['/admin/offers']),
      error: (err) => console.log(err),
    });
  }
}

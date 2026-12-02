import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Offer } from '../../../models/offer';
import { OfferService } from '../../../services/offer-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-offer-update',
  styleUrl: './offer-update.css',
  templateUrl: './offer-update.html',
})
export class OfferUpdate implements OnInit {
  private offerService = inject(OfferService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, discountText: ['', Validators.required], title: ['', Validators.required], description: '', placement: ['Home', Validators.required]});

  ngOnInit() {
    const rowData = history.state?.data as Offer | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/offers']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.offerService.update(this.updateForm.getRawValue() as Offer).subscribe({
      next: () => this.router.navigate(['/admin/offers']),
      error: (err) => console.log(err),
    });
  }
}

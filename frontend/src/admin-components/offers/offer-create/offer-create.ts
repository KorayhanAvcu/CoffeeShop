import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Offer } from '../../../models/offer';
import { OfferService } from '../../../services/offer-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-offer-create',
  styleUrl: './offer-create.css',
  templateUrl: './offer-create.html',
})
export class OfferCreate {
  private offerService = inject(OfferService);
  private router = inject(Router);

  offer: Offer = { id: 0, discountText: '', title: '', description: '', placement: 'Home' };

  create() {
    this.offerService.create(this.offer).subscribe({
      next: () => this.router.navigate(['/admin/offers']),
      error: (err) => console.log(err),
    });
  }
}

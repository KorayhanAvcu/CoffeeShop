import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Offer } from '../../../models/offer';
import { OfferService } from '../../../services/offer-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-offer-update',
  styleUrl: './offer-update.css',
  templateUrl: './offer-update.html',
})
export class OfferUpdate implements OnInit {
  private offerService = inject(OfferService);
  private router = inject(Router);

  offer: Offer = { id: 0, discountText: '', title: '', description: '', placement: 'Home' };

  ngOnInit() {
    const rowData = history.state?.data as Offer | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/offers']);
      return;
    }
    this.offer = { ...rowData };
  }

  update() {
    this.offerService.update(this.offer).subscribe({
      next: () => this.router.navigate(['/admin/offers']),
      error: (err) => console.log(err),
    });
  }
}

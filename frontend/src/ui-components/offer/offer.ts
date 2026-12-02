import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Offer as OfferModel } from '../../models/offer';
import { OfferService } from '../../services/offer-service';

@Component({
  imports: [],
  selector: 'app-offer',
  styleUrl: './offer.css',
  templateUrl: './offer.html',
})
export class Offer implements OnInit {
  private offerService = inject(OfferService);

  offers = signal<OfferModel[]>([]);

  // Sadece ana sayfa için işaretlenen ilk teklif
  homeOffer = computed(() => this.offers().find((o) => o.placement === 'Home'));

  ngOnInit() {
    this.offerService.getAll().subscribe({
      next: (response) => this.offers.set(response),
      error: (err) => console.log(err),
    });
  }
}

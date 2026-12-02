import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Offer } from '../../../models/offer';
import { OfferService } from '../../../services/offer-service';

@Component({
  imports: [RouterLink],
  selector: 'app-offer-list',
  styleUrl: './offer-list.css',
  templateUrl: './offer-list.html',
})
export class OfferList implements OnInit {
  private offerService = inject(OfferService);

  items = signal<Offer[]>([]);

  ngOnInit() {
    this.offerService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Offer) {
    if (!confirm(`"${item.title}" silinsin mi?`)) {
      return;
    }
    this.offerService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

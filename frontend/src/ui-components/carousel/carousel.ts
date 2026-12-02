import { Component, inject, OnInit, signal } from '@angular/core';
import { Banner } from '../../models/banner';
import { BannerService } from '../../services/banner-service';

@Component({
  imports: [],
  selector: 'app-carousel',
  styleUrl: './carousel.css',
  templateUrl: './carousel.html',
})
export class Carousel implements OnInit {
  private bannerService = inject(BannerService);

  banners = signal<Banner[]>([]);

  ngOnInit() {
    this.bannerService.getAll().subscribe({
      next: (response) => this.banners.set(response),
      error: (err) => console.log(err),
    });
  }
}

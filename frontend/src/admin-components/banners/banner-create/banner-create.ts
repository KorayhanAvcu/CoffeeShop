import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Banner } from '../../../models/banner';
import { BannerService } from '../../../services/banner-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-banner-create',
  styleUrl: './banner-create.css',
  templateUrl: './banner-create.html',
})
export class BannerCreate {
  private bannerService = inject(BannerService);
  private router = inject(Router);

  banner: Banner = { id: 0, title: '', subtitle: '', description: '', imageUrl: '' };

  create() {
    this.bannerService.create(this.banner).subscribe({
      next: () => this.router.navigate(['/admin/banners']),
      error: (err) => console.log(err),
    });
  }
}

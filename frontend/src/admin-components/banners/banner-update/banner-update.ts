import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Banner } from '../../../models/banner';
import { BannerService } from '../../../services/banner-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-banner-update',
  styleUrl: './banner-update.css',
  templateUrl: './banner-update.html',
})
export class BannerUpdate implements OnInit {
  private bannerService = inject(BannerService);
  private router = inject(Router);

  banner: Banner = { id: 0, title: '', subtitle: '', description: '', imageUrl: '' };

  ngOnInit() {
    const rowData = history.state?.data as Banner | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/banners']);
      return;
    }
    this.banner = { ...rowData }; // kopya üzerinde çalış
  }

  update() {
    this.bannerService.update(this.banner).subscribe({
      next: () => this.router.navigate(['/admin/banners']),
      error: (err) => console.log(err),
    });
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Banner } from '../../../models/banner';
import { BannerService } from '../../../services/banner-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-banner-update',
  styleUrl: './banner-update.css',
  templateUrl: './banner-update.html',
})
export class BannerUpdate implements OnInit {
  private bannerService = inject(BannerService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, title: ['', Validators.required], subtitle: ['', Validators.required], description: '', imageUrl: ['', Validators.required]});

  ngOnInit() {
    const rowData = history.state?.data as Banner | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/banners']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.bannerService.update(this.updateForm.getRawValue() as Banner).subscribe({
      next: () => this.router.navigate(['/admin/banners']),
      error: (err) => console.log(err),
    });
  }
}

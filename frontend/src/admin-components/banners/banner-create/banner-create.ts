import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Banner } from '../../../models/banner';
import { BannerService } from '../../../services/banner-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-banner-create',
  styleUrl: './banner-create.css',
  templateUrl: './banner-create.html',
})
export class BannerCreate {
  private bannerService = inject(BannerService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, title: ['', Validators.required], subtitle: ['', Validators.required], description: '', imageUrl: ['', Validators.required]});

  create() {
    this.bannerService.create(this.createForm.getRawValue() as Banner).subscribe({
      next: () => this.router.navigate(['/admin/banners']),
      error: (err) => console.log(err),
    });
  }
}

import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { About } from '../../../models/about';
import { AboutService } from '../../../services/about-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-about-create',
  styleUrl: './about-create.css',
  templateUrl: './about-create.html',
})
export class AboutCreate {
  private aboutService = inject(AboutService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, title: ['', Validators.required], subtitle: '', story: ['', Validators.required], vision: ['', Validators.required], imageUrl: ['', Validators.required]});

  create() {
    this.aboutService.create(this.createForm.getRawValue() as About).subscribe({
      next: () => this.router.navigate(['/admin/abouts']),
      error: (err) => console.log(err),
    });
  }
}

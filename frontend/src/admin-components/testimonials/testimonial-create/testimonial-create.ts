import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Testimonial } from '../../../models/testimonial';
import { TestimonialService } from '../../../services/testimonial-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-testimonial-create',
  styleUrl: './testimonial-create.css',
  templateUrl: './testimonial-create.html',
})
export class TestimonialCreate {
  private testimonialService = inject(TestimonialService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, clientName: ['', Validators.required], profession: '', comment: ['', Validators.required], imageUrl: '' });

  create() {
    this.testimonialService.create(this.createForm.getRawValue() as Testimonial).subscribe({
      next: () => this.router.navigate(['/admin/testimonials']),
      error: (err) => console.log(err),
    });
  }
}

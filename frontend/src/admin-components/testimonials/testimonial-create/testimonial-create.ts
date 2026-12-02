import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Testimonial } from '../../../models/testimonial';
import { TestimonialService } from '../../../services/testimonial-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-testimonial-create',
  styleUrl: './testimonial-create.css',
  templateUrl: './testimonial-create.html',
})
export class TestimonialCreate {
  private testimonialService = inject(TestimonialService);
  private router = inject(Router);

  testimonial: Testimonial = { id: 0, clientName: '', profession: '', comment: '', imageUrl: '' };

  create() {
    this.testimonialService.create(this.testimonial).subscribe({
      next: () => this.router.navigate(['/admin/testimonials']),
      error: (err) => console.log(err),
    });
  }
}

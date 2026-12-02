import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Testimonial } from '../../../models/testimonial';
import { TestimonialService } from '../../../services/testimonial-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-testimonial-update',
  styleUrl: './testimonial-update.css',
  templateUrl: './testimonial-update.html',
})
export class TestimonialUpdate implements OnInit {
  private testimonialService = inject(TestimonialService);
  private router = inject(Router);

  testimonial: Testimonial = { id: 0, clientName: '', profession: '', comment: '', imageUrl: '' };

  ngOnInit() {
    const rowData = history.state?.data as Testimonial | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/testimonials']);
      return;
    }
    this.testimonial = { ...rowData }; // kopya üzerinde çalış
  }

  update() {
    this.testimonialService.update(this.testimonial).subscribe({
      next: () => this.router.navigate(['/admin/testimonials']),
      error: (err) => console.log(err),
    });
  }
}

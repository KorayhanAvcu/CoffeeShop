import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Testimonial } from '../../../models/testimonial';
import { TestimonialService } from '../../../services/testimonial-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-testimonial-update',
  styleUrl: './testimonial-update.css',
  templateUrl: './testimonial-update.html',
})
export class TestimonialUpdate implements OnInit {
  private testimonialService = inject(TestimonialService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, clientName: ['', Validators.required], profession: '', comment: ['', Validators.required], imageUrl: '' });

  ngOnInit() {
    const rowData = history.state?.data as Testimonial | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/testimonials']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.testimonialService.update(this.updateForm.getRawValue() as Testimonial).subscribe({
      next: () => this.router.navigate(['/admin/testimonials']),
      error: (err) => console.log(err),
    });
  }
}

import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Testimonial } from '../../../models/testimonial';
import { TestimonialService } from '../../../services/testimonial-service';

@Component({
  imports: [RouterLink],
  selector: 'app-testimonial-list',
  styleUrl: './testimonial-list.css',
  templateUrl: './testimonial-list.html',
})
export class TestimonialList implements OnInit {
  private testimonialService = inject(TestimonialService);

  items = signal<Testimonial[]>([]);
  search = signal('');

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    return this.items().filter((i) => i.clientName.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.testimonialService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Testimonial) {
    if (!confirm(`"${item.clientName}" silinsin mi?`)) {
      return;
    }
    this.testimonialService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

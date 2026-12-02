import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { Testimonial as TestimonialModel } from '../../models/testimonial';
import { TestimonialService } from '../../services/testimonial-service';

// Tema, owlCarousel eklentisini jQuery ile kullanır (angular.json scripts içinde yüklenir)
declare const jQuery: any;

@Component({
  imports: [],
  selector: 'app-testimonial',
  styleUrl: './testimonial.css',
  templateUrl: './testimonial.html',
})
export class Testimonial implements OnInit, OnDestroy {
  private testimonialService = inject(TestimonialService);
  private injector = inject(Injector);

  items = signal<TestimonialModel[]>([]);
  carousel = viewChild<ElementRef<HTMLElement>>('carousel');
  private owlElement: HTMLElement | null = null;

  ngOnInit() {
    this.testimonialService.getAll().subscribe({
      next: (response) => {
        this.items.set(response);
        // Eklenti, öğeler çizildikten SONRA başlatılmalı (main.js sayfa yüklenirken çalışır, veri henüz yoktur)
        afterNextRender(() => this.startOwl(), { injector: this.injector });
      },
      error: (err) => console.log(err),
    });
  }

  private startOwl() {
    const element = this.carousel()?.nativeElement;
    if (!element || this.owlElement) {
      return;
    }
    jQuery(element).owlCarousel({
      autoplay: true,
      smartSpeed: 1500,
      margin: 30,
      dots: true,
      loop: this.items().length > 3,
      center: true,
      responsive: { 0: { items: 1 }, 576: { items: 1 }, 768: { items: 2 }, 992: { items: 3 } },
    });
    this.owlElement = element;
  }

  ngOnDestroy() {
    // Owl, Angular'ın sahip olduğu DOM'u yeniden düzenler: sayfadan çıkarken temizle
    if (this.owlElement) {
      jQuery(this.owlElement).trigger('destroy.owl.carousel');
    }
  }
}

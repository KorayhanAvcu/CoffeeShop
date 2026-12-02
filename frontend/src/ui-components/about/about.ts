import { Component, inject, OnInit, signal } from '@angular/core';
import { About as AboutModel } from '../../models/about';
import { AboutService } from '../../services/about-service';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About implements OnInit {
  private aboutService = inject(AboutService);

  // Tek kayıt gösterilir: listenin ilk elemanı (yoksa null)
  about = signal<AboutModel | null>(null);

  ngOnInit() {
    this.aboutService.getAll().subscribe({
      next: (response) => this.about.set(response[0] ?? null),
      error: (err) => console.log(err),
    });
  }
}

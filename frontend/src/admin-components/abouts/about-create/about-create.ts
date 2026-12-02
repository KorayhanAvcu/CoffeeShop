import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { About } from '../../../models/about';
import { AboutService } from '../../../services/about-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-about-create',
  styleUrl: './about-create.css',
  templateUrl: './about-create.html',
})
export class AboutCreate {
  private aboutService = inject(AboutService);
  private router = inject(Router);

  about: About = { id: 0, title: '', subtitle: '', story: '', vision: '', imageUrl: '' };

  create() {
    this.aboutService.create(this.about).subscribe({
      next: () => this.router.navigate(['/admin/abouts']),
      error: (err) => console.log(err),
    });
  }
}

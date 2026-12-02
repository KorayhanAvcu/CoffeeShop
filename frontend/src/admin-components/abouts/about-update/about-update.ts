import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { About } from '../../../models/about';
import { AboutService } from '../../../services/about-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-about-update',
  styleUrl: './about-update.css',
  templateUrl: './about-update.html',
})
export class AboutUpdate implements OnInit {
  private aboutService = inject(AboutService);
  private router = inject(Router);

  about: About = { id: 0, title: '', subtitle: '', story: '', vision: '', imageUrl: '' };

  ngOnInit() {
    const rowData = history.state?.data as About | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/abouts']);
      return;
    }
    this.about = { ...rowData }; // kopya üzerinde çalış
  }

  update() {
    this.aboutService.update(this.about).subscribe({
      next: () => this.router.navigate(['/admin/abouts']),
      error: (err) => console.log(err),
    });
  }
}

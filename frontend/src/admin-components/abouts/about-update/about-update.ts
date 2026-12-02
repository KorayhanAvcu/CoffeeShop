import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { About } from '../../../models/about';
import { AboutService } from '../../../services/about-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-about-update',
  styleUrl: './about-update.css',
  templateUrl: './about-update.html',
})
export class AboutUpdate implements OnInit {
  private aboutService = inject(AboutService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  updateForm = this.fb.group({ id: 0, title: ['', Validators.required], subtitle: '', story: ['', Validators.required], vision: ['', Validators.required], imageUrl: ['', Validators.required]});

  ngOnInit() {
    const rowData = history.state?.data as About | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/abouts']);
      return;
    }
    this.updateForm.patchValue(rowData);
  }

  update() {
    this.aboutService.update(this.updateForm.getRawValue() as About).subscribe({
      next: () => this.router.navigate(['/admin/abouts']),
      error: (err) => console.log(err),
    });
  }
}

import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ContactInfo } from '../../../models/contact-info';
import { ContactInfoService } from '../../../services/contact-info-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-contact-info-create',
  styleUrl: './contact-info-create.css',
  templateUrl: './contact-info-create.html',
})
export class ContactInfoCreate {
  private contactInfoService = inject(ContactInfoService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, address: ['', Validators.required], phone: ['', Validators.required], email: ['', Validators.required], description: '', twitter: '', facebook: '', linkedIn: '', instagram: '' });

  create() {
    this.contactInfoService.create(this.createForm.getRawValue() as ContactInfo).subscribe({
      next: () => this.router.navigate(['/admin/contact-infos']),
      error: (err) => console.log(err),
    });
  }
}

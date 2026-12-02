import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ContactInfo } from '../../../models/contact-info';
import { ContactInfoService } from '../../../services/contact-info-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-contact-info-create',
  styleUrl: './contact-info-create.css',
  templateUrl: './contact-info-create.html',
})
export class ContactInfoCreate {
  private contactInfoService = inject(ContactInfoService);
  private router = inject(Router);

  contactInfo: ContactInfo = { id: 0, address: '', phone: '', email: '', description: '', twitter: '', facebook: '', linkedIn: '', instagram: '' };

  create() {
    this.contactInfoService.create(this.contactInfo).subscribe({
      next: () => this.router.navigate(['/admin/contact-infos']),
      error: (err) => console.log(err),
    });
  }
}

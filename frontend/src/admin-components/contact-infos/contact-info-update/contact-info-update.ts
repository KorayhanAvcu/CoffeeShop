import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ContactInfo } from '../../../models/contact-info';
import { ContactInfoService } from '../../../services/contact-info-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-contact-info-update',
  styleUrl: './contact-info-update.css',
  templateUrl: './contact-info-update.html',
})
export class ContactInfoUpdate implements OnInit {
  private contactInfoService = inject(ContactInfoService);
  private router = inject(Router);

  contactInfo: ContactInfo = { id: 0, address: '', phone: '', email: '', description: '', twitter: '', facebook: '', linkedIn: '', instagram: '' };

  ngOnInit() {
    const rowData = history.state?.data as ContactInfo | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/contact-infos']);
      return;
    }
    this.contactInfo = { ...rowData };
  }

  update() {
    this.contactInfoService.update(this.contactInfo).subscribe({
      next: () => this.router.navigate(['/admin/contact-infos']),
      error: (err) => console.log(err),
    });
  }
}

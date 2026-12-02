import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactInfo } from '../../../models/contact-info';
import { ContactInfoService } from '../../../services/contact-info-service';

@Component({
  imports: [RouterLink],
  selector: 'app-contact-info-list',
  styleUrl: './contact-info-list.css',
  templateUrl: './contact-info-list.html',
})
export class ContactInfoList implements OnInit {
  private contactInfoService = inject(ContactInfoService);

  items = signal<ContactInfo[]>([]);

  ngOnInit() {
    this.contactInfoService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: ContactInfo) {
    if (!confirm(`"${item.address}" silinsin mi?`)) {
      return;
    }
    this.contactInfoService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

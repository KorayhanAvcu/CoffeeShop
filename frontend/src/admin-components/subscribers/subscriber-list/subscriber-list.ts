import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Subscriber } from '../../../models/subscriber';
import { SubscriberService } from '../../../services/subscriber-service';

@Component({
  imports: [DatePipe],
  selector: 'app-subscriber-list',
  styleUrl: './subscriber-list.css',
  templateUrl: './subscriber-list.html',
})
export class SubscriberList implements OnInit {
  private subscriberService = inject(SubscriberService);

  items = signal<Subscriber[]>([]);

  ngOnInit() {
    this.subscriberService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: Subscriber) {
    if (!confirm(`"${item.email}" aboneliği silinsin mi?`)) {
      return;
    }
    this.subscriberService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OpenHour } from '../../../models/open-hour';
import { OpenHourService } from '../../../services/open-hour-service';

@Component({
  imports: [RouterLink],
  selector: 'app-open-hour-list',
  styleUrl: './open-hour-list.css',
  templateUrl: './open-hour-list.html',
})
export class OpenHourList implements OnInit {
  private openHourService = inject(OpenHourService);

  items = signal<OpenHour[]>([]);

  ngOnInit() {
    this.openHourService.getAll().subscribe({
      next: (response) => this.items.set(response),
      error: (err) => console.log(err),
    });
  }

  delete(item: OpenHour) {
    if (!confirm(`"${item.dayRange}" silinsin mi?`)) {
      return;
    }
    this.openHourService.delete(item.id).subscribe({
      next: () => this.items.update((list) => list.filter((i) => i.id !== item.id)),
      error: (err: HttpErrorResponse) => console.log(err),
    });
  }
}

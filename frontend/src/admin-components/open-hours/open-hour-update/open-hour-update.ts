import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { OpenHour } from '../../../models/open-hour';
import { OpenHourService } from '../../../services/open-hour-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-open-hour-update',
  styleUrl: './open-hour-update.css',
  templateUrl: './open-hour-update.html',
})
export class OpenHourUpdate implements OnInit {
  private openHourService = inject(OpenHourService);
  private router = inject(Router);

  openHour: OpenHour = { id: 0, dayRange: '', hours: '' };

  ngOnInit() {
    const rowData = history.state?.data as OpenHour | undefined;

    // Adrese doğrudan girilirse state boştur: listeye dön
    if (!rowData) {
      this.router.navigate(['/admin/open-hours']);
      return;
    }
    this.openHour = { ...rowData };
  }

  update() {
    this.openHourService.update(this.openHour).subscribe({
      next: () => this.router.navigate(['/admin/open-hours']),
      error: (err) => console.log(err),
    });
  }
}

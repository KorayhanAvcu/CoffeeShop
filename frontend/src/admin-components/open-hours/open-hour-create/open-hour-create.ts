import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { OpenHour } from '../../../models/open-hour';
import { OpenHourService } from '../../../services/open-hour-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-open-hour-create',
  styleUrl: './open-hour-create.css',
  templateUrl: './open-hour-create.html',
})
export class OpenHourCreate {
  private openHourService = inject(OpenHourService);
  private router = inject(Router);

  openHour: OpenHour = { id: 0, dayRange: '', hours: '' };

  create() {
    this.openHourService.create(this.openHour).subscribe({
      next: () => this.router.navigate(['/admin/open-hours']),
      error: (err) => console.log(err),
    });
  }
}

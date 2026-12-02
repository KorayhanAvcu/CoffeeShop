import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { OpenHour } from '../../../models/open-hour';
import { OpenHourService } from '../../../services/open-hour-service';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-open-hour-create',
  styleUrl: './open-hour-create.css',
  templateUrl: './open-hour-create.html',
})
export class OpenHourCreate {
  private openHourService = inject(OpenHourService);
  private router = inject(Router);
  private fb = inject(NonNullableFormBuilder);

  createForm = this.fb.group({ id: 0, dayRange: ['', Validators.required], hours: ['', Validators.required]});

  create() {
    this.openHourService.create(this.createForm.getRawValue() as OpenHour).subscribe({
      next: () => this.router.navigate(['/admin/open-hours']),
      error: (err) => console.log(err),
    });
  }
}

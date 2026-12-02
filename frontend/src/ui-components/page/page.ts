import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { About } from '../about/about';
import { Contact } from '../contact/contact';
import { Menu } from '../menu/menu';
import { Reservation } from '../reservation/reservation';
import { Services } from '../services/services';
import { Testimonial } from '../testimonial/testimonial';

// Tek sayfa kabuğu: başlık bandı + route verisine (data) göre seçilen bölüm.
// withComponentInputBinding sayesinde route'taki data alanları input olarak gelir.
@Component({
  imports: [RouterLink, About, Services, Menu, Reservation, Testimonial, Contact],
  selector: 'app-page',
  styleUrl: './page.css',
  templateUrl: './page.html',
})
export class Page {
  title = input('');
  section = input('');
}

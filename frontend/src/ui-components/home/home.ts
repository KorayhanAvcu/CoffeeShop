import { Component } from '@angular/core';
import { About } from '../about/about';
import { Carousel } from '../carousel/carousel';
import { Menu } from '../menu/menu';
import { Offer } from '../offer/offer';
import { Reservation } from '../reservation/reservation';
import { Services } from '../services/services';
import { Testimonial } from '../testimonial/testimonial';

@Component({
  imports: [Carousel, About, Services, Offer, Menu, Reservation, Testimonial],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}

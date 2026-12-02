import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../ui-components/footer/footer';
import { Navbar } from '../../ui-components/navbar/navbar';

@Component({
  imports: [RouterOutlet, Navbar, Footer],
  selector: 'app-ui-layout',
  styleUrl: './ui-layout.css',
  templateUrl: './ui-layout.html',
})
export class UiLayout {
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

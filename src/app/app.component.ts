import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './public/core/components/header/header.component';
import { FooterComponent } from './public/core/components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    HeaderComponent, 
    FooterComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.componnet.scss'
})
export class App {
  protected readonly title = signal('frontend');
}

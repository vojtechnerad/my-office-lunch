import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NxWelcome } from './nx-welcome';
import { AppStore } from './state/app.store';

@Component({
  imports: [NxWelcome, RouterModule],
  selector: 'mol-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = inject(AppStore).title;
}

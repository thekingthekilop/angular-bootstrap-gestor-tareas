<<<<<<< HEAD
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemListComponent } from './item-list/item-list.component';
=======
﻿import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TrackingState } from './store/tracking.reducer';
import { resetTracking } from './store/tracking.actions';
import { MapComponent } from './components/map/map.component';
import { AnimatedCounterComponent } from './components/animated-counter/animated-counter.component';
import { ClickTrackerDirective } from './directives/click-tracker.directive';
>>>>>>> dbfce7d12d749c7f3149f68ac1235bf595dc2e97

@Component({
  selector: 'app-root',
  standalone: true,
<<<<<<< HEAD
  imports: [CommonModule, ItemListComponent],
  template: `
    <div class="min-vh-100 bg-light">
      <!-- Navbar de Bootstrap -->
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
          <a class="navbar-brand" href="#">
            Mi App Bootstrap
          </a>
        </div>
      </nav>

      <!-- Nuestro componente de listado -->
      <app-item-list></app-item-list>

      <!-- Footer -->
      <footer class="bg-dark text-white text-center py-3 mt-5">
        <div class="container">
          <p class="mb-0">&copy; 2025 Mi App Angular con Bootstrap</p>
        </div>
      </footer>
    </div>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'bootstrap-project';
}
=======
  imports: [
    CommonModule, 
    RouterOutlet, 
    MapComponent, 
    AnimatedCounterComponent,
    ClickTrackerDirective
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  private store = inject(Store);
  tracking: Observable<TrackingState>;

  constructor() {
    this.tracking = this.store.select('tracking');
  }

  resetCounters() {
    this.store.dispatch(resetTracking());
  }
}
>>>>>>> dbfce7d12d749c7f3149f68ac1235bf595dc2e97

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
<<<<<<< HEAD
  protected readonly title = signal('bootstrap-project');
=======
  protected readonly title = signal('mapa-tracker-correcto');
>>>>>>> dbfce7d12d749c7f3149f68ac1235bf595dc2e97
}

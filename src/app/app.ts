import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule],
  template: `<h2 style="color: #007bff">Angular Microfrontend Demo</h2>
    <router-outlet></router-outlet>`
})
export class App {}

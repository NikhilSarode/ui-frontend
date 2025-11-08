import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit {
  message: string = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    console.log("here")
    this.api.getHomeData().subscribe(data => {
      this.message = data;
    });
  }
}

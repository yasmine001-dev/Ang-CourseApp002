import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgbdCarouselPause } from '../../components/home-carousel/home-carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, NgbdCarouselPause],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}

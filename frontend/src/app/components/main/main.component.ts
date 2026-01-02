import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingsService } from '../../services/listings.service';
import { Listing } from '../../interfaces/listing.interface';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-main',
  imports: [RouterLink],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss',
})
export class MainComponent implements OnInit {
  listings: Listing[] = [];

  constructor(public authService: AuthService, private listingsService: ListingsService) { }

  ngOnInit(): void {
    this.listingsService.getListings().subscribe(data => {
      this.listings = data;
    });
  }
}

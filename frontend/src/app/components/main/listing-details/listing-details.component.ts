import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListingsService } from '../../../services/listings.service';
import { Listing } from '../../../interfaces/listing.interface';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-listing-details',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule],
  templateUrl: './listing-details.component.html',
  styleUrl: './listing-details.component.scss',
})
export class ListingDetailsComponent implements OnInit {
  listing: Listing | null = null;
  returnUrl = '/';
  returnLabel = 'Wróć do listy';
  constructor(
    private route: ActivatedRoute,
    private listingsService: ListingsService
  ) { }

  ngOnInit(): void {
    if (history.state?.from === 'profile') {
      this.returnUrl = '/profile';
      this.returnLabel = 'Wróć do profilu';
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.listingsService.getListingById(id).subscribe(data => {
        this.listing = data;
      });
    }
  }
}

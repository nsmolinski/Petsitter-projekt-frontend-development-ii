import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ListingsService } from '../../../services/listings.service';
import { AuthService } from '../../../services/auth.service';
import { Listing } from '../../../interfaces/listing.interface';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmModalComponent } from '../../confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-listing-details',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule, ConfirmModalComponent],
  templateUrl: './listing-details.component.html',
  styleUrl: './listing-details.component.scss',
})
export class ListingDetailsComponent implements OnInit {
  listing: Listing | null = null;
  returnUrl = '/';
  returnLabel = 'Wróć do listy';
  showDeleteModal = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private listingsService: ListingsService,
    public authService: AuthService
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

  deleteListing(): void {
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (this.listing) {
      this.listingsService.deleteListing(this.listing.id).subscribe({
        next: () => {
          this.showDeleteModal = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Błąd podczas usuwania:', err);
          this.showDeleteModal = false;
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
  }
}

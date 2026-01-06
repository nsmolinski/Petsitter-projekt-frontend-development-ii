import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ListingsService } from '../../../services/listings.service';
import { AuthService } from '../../../services/auth.service';
import { Listing } from '../../../interfaces/listing.interface';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmModalComponent } from '../../confirm-modal/confirm-modal.component';
import { ToastService } from '../../../services/toast.service';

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
    public authService: AuthService,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    if (history.state?.from === 'profile') {
      this.returnUrl = '/profile';
      this.returnLabel = 'Wróć do profilu';
    }

    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.listingsService.getListingById(id).subscribe({
        next: (data) => {
          this.listing = data;
        },
        error: (err) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem.');
          } else if (err.status === 404) {
            this.toastService.error('Ogłoszenie już nie istnieje.');
            this.router.navigate(['/']);
          } else {
            this.toastService.error('Wystąpił błąd podczas pobierania ogłoszenia.');
          }
        }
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
          this.toastService.success('Ogłoszenie zostało usunięte.');
          this.showDeleteModal = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.showDeleteModal = false;
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem. Sprawdź połączenie internetowe.');
          } else if (err.status === 404) {
            this.toastService.error('To ogłoszenie zostało już usunięte.');
            this.router.navigate(['/']);
          } else if (err.status === 403) {
            this.toastService.error('Brak uprawnień do usunięcia tego ogłoszenia.');
          } else if (err.status === 409) {
            this.toastService.error('Nie można usunąć ogłoszenia, ponieważ jest powiązane z innymi elementami.');
          } else {
            this.toastService.error('Wystąpił błąd podczas usuwania ogłoszenia.');
          }
        }
      });
    }
  }

  cancelDelete(): void {
    this.showDeleteModal = false;
  }
}

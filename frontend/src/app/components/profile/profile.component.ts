import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingsService } from '../../services/listings.service';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Listing } from '../../interfaces/listing.interface';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  userListings: Listing[] = [];
  isLoading = true;

  constructor(
    public authService: AuthService,
    private listingsService: ListingsService,
    private router: Router,
    private toastService: ToastService
  ) { }

  ngOnInit(): void {
    const currentUser = this.authService.user;
    if (currentUser) {
      this.listingsService.getListings().subscribe({
        next: (listings) => {
          this.userListings = listings.filter(l => l.userId === currentUser.id);
          this.isLoading = false;
        },
        error: () => {
          this.toastService.error('Nie udało się pobrać Twoich ogłoszeń.');
          this.isLoading = false;
        }
      });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

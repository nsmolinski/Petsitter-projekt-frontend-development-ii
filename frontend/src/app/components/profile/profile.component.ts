import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingsService } from '../../services/listings.service';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, AsyncPipe, CurrencyPipe } from '@angular/common';
import { map, Observable, shareReplay } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { Listing } from '../../interfaces/listing.interface';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, DatePipe, AsyncPipe, CurrencyPipe, MatIconModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  userListings$: Observable<Listing[]> | undefined;
  userListingsCount$: Observable<number> | undefined;

  constructor(
    public authService: AuthService,
    private listingsService: ListingsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const currentUser = this.authService.user;
    if (currentUser) {
      const allListings$ = this.listingsService.getListings().pipe(shareReplay(1));

      this.userListings$ = allListings$.pipe(
        map(listings => listings.filter(l => l.userId === currentUser.id))
      );

      this.userListingsCount$ = this.userListings$.pipe(
        map(listings => listings.length)
      );
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}

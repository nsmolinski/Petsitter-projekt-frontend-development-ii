import { Component, OnInit, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ListingsService } from '../../services/listings.service';
import { Router, RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Listing } from '../../interfaces/listing.interface';
import { ToastService } from '../../services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe, MatIconModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  public userListings: Listing[] = [];
  public isLoading = true;
  public isEditingUsername = false;
  public editedUsername = '';
  public authService = inject(AuthService);
  private listingsService = inject(ListingsService);
  private router = inject(Router);
  private toastService = inject(ToastService);


  public ngOnInit(): void {
    const currentUser = this.authService.user;
    if (currentUser) {
      this.listingsService.getListings().subscribe({
        next: (listings) => {
          this.userListings = listings.filter((l) => l.userId === currentUser.id);
          this.isLoading = false;
        },
        error: (err: HttpErrorResponse) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem.');
          } else if (err.status === 500) {
            this.toastService.error('Wystąpił błąd serwera. Spróbuj ponownie później.');
          } else {
            this.toastService.error('Nie udało się pobrać Twoich ogłoszeń.');
          }
          this.isLoading = false;
        }
      });
    }
  }

  public startEditUsername(): void {
    this.editedUsername = this.authService.user?.username || '';
    this.isEditingUsername = true;
  }

  public cancelEditUsername(): void {
    this.isEditingUsername = false;
  }

  public saveUsername(): void {
    const user = this.authService.user;
    if (!user || !this.editedUsername.trim()) {
      return;
    }

    this.authService.updateUser(user.id, { username: this.editedUsername.trim() }).subscribe({
      next: (_updatedUser) => {
        this.toastService.success('Nazwa użytkownika została zaktualizowana!');
        this.isEditingUsername = false;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Błąd aktualizacji:', err);
        if (!err.status || err.status === 0) {
          this.toastService.error('Nie można połączyć się z serwerem.');
        } else if (err.status === 403) {
          this.toastService.error('Brak uprawnień do edycji.');
        } else if (err.status === 404) {
          this.toastService.error('Użytkownik nie został znaleziony.');
        } else {
          this.toastService.error(`Wystąpił błąd podczas aktualizacji (${err.status}).`);
        }
      }
    });
  }

  public logout(): void {
    this.authService.logout();
    void this.router.navigate(['/']);
  }
}

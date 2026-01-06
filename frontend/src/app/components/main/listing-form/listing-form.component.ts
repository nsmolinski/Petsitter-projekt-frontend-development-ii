import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormGroup, Validators, NonNullableFormBuilder } from '@angular/forms';
import { ListingsService } from '../../../services/listings.service';
import { AuthService } from '../../../services/auth.service';
import { ListingForm, GeneralInfoForm, DetailsForm } from './listing-form-interface';
import { MatIconModule } from '@angular/material/icon';
import { Listing } from '../../../interfaces/listing.interface';
import { ToastService } from '../../../services/toast.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-listing-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './listing-form.component.html',
  styleUrl: './listing-form.component.scss',
})
export class ListingFormComponent implements OnInit {
  public isEditMode = false;
  public listingId: number | null = null;
  public isLoading = false;
  public fromProfile = false;
  public backUrl = '/';

  private fb = inject(NonNullableFormBuilder);
  private listingsService = inject(ListingsService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private toastService = inject(ToastService);

  public listingForm: FormGroup<ListingForm>;

  public constructor() {
    this.listingForm = this.fb.group<ListingForm>({
      general: this.fb.group<GeneralInfoForm>({
        description: this.fb.control('', [Validators.required, Validators.minLength(5)]),
        type: this.fb.control('dog', [Validators.required]),
        price: this.fb.control(0, [Validators.required, Validators.min(0)]),
      }),
      details: this.fb.group<DetailsForm>({
        content: this.fb.control('', [Validators.required, Validators.minLength(10)]),
      }),
    });
  }

  public ngOnInit(): void {
    if ((history.state as { from?: string }).from === 'profile') {
      this.fromProfile = true;
      this.backUrl = '/profile';
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.listingId = Number(id);
      this.backUrl = '/listing-details/' + id;
      this.loadListing(this.listingId);
    }
  }

  public loadListing(id: number): void {
    this.isLoading = true;
    this.listingsService.getListingById(id).subscribe({
      next: (listing) => {
        if (listing.userId !== this.authService.user?.id) {
          void this.router.navigate(['/']);
          
return;
        }

        this.listingForm.patchValue({
          general: {
            description: listing.description,
            type: listing.type,
            price: listing.price,
          },
          details: {
            content: listing.details,
          },
        });
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        if (!err.status || err.status === 0) {
          this.toastService.error('Nie można połączyć się z serwerem.');
        } else if (err.status === 404) {
          this.toastService.error('Nie znaleziono ogłoszenia do edycji.');
        } else {
          this.toastService.error('Wystąpił błąd podczas ładowania ogłoszenia.');
        }
        void this.router.navigate(['/']);
      },
    });
  }

  public submit(): void {
    if (this.listingForm.invalid) {
      this.listingForm.markAllAsTouched();
      
return;
    }

    const formValue = this.listingForm.getRawValue();
    const payload: Partial<Listing> = {
      description: formValue.general.description,
      type: formValue.general.type,
      price: formValue.general.price,
      details: formValue.details.content,
      userId: this.authService.user?.id,
      date: new Date().toISOString().split('T')[0],
    };

    if (this.isEditMode && this.listingId) {
      this.listingsService.updateListing(this.listingId, payload).subscribe({
        next: () => {
          this.toastService.success('Ogłoszenie zostało zaktualizowane!');
          void this.router.navigate(['/listing-details', this.listingId], {
            state: { from: this.fromProfile ? 'profile' : 'main' }
          });
        },
        error: (err: HttpErrorResponse) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem. Sprawdź połączenie internetowe.');
          } else if (err.status === 404) {
            this.toastService.error('Ogłoszenie już nie istnieje.');
            void this.router.navigate(['/']);
          } else if (err.status === 403) {
            this.toastService.error('Brak uprawnień do edycji tego ogłoszenia.');
          } else {
            this.toastService.error('Wystąpił błąd podczas aktualizacji ogłoszenia.');
          }
        }
      });
    } else {
      this.listingsService.addListing(payload).subscribe({
        next: (newListing) => {
          this.toastService.success('Ogłoszenie zostało dodane!');
          void this.router.navigate(['/listing-details', newListing.id], {
            state: { from: this.fromProfile ? 'profile' : 'main' }
          });
        },
        error: (err: HttpErrorResponse) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem. Sprawdź połączenie internetowe.');
          } else {
            this.toastService.error('Wystąpił błąd podczas dodawania ogłoszenia.');
          }
        }
      });
    }
  }
}

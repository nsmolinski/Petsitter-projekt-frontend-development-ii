import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormGroup, Validators, NonNullableFormBuilder } from '@angular/forms';
import { ListingsService } from '../../../services/listings.service';
import { AuthService } from '../../../services/auth.service';
import { ListingForm, GeneralInfoForm, DetailsForm } from './listing-form-interface';
import { MatIconModule } from '@angular/material/icon';
import { Listing } from '../../../interfaces/listing.interface';
import { ToastService } from '../../../services/toast.service';

@Component({
  selector: 'app-listing-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './listing-form.component.html',
  styleUrl: './listing-form.component.scss',
})
export class ListingFormComponent implements OnInit {
  isEditMode = false;
  listingId: number | null = null;
  isLoading = false;
  fromProfile = false;
  backUrl = '/';

  listingForm: FormGroup<ListingForm>;

  constructor(
    private fb: NonNullableFormBuilder,
    private listingsService: ListingsService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private toastService: ToastService
  ) {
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

  ngOnInit(): void {
    if (history.state?.from === 'profile') {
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

  loadListing(id: number): void {
    this.isLoading = true;
    this.listingsService.getListingById(id).subscribe({
      next: (listing) => {
        if (listing.userId !== this.authService.user?.id) {
          this.router.navigate(['/']);
          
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
      error: (err) => {
        this.isLoading = false;
        if (!err.status || err.status === 0) {
          this.toastService.error('Nie można połączyć się z serwerem.');
        } else if (err.status === 404) {
          this.toastService.error('Nie znaleziono ogłoszenia do edycji.');
        } else {
          this.toastService.error('Wystąpił błąd podczas ładowania ogłoszenia.');
        }
        this.router.navigate(['/']);
      },
    });
  }

  submit(): void {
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
          this.router.navigate(['/listing-details', this.listingId], {
            state: { from: this.fromProfile ? 'profile' : 'main' }
          });
        },
        error: (err) => {
          if (!err.status || err.status === 0) {
            this.toastService.error('Nie można połączyć się z serwerem. Sprawdź połączenie internetowe.');
          } else if (err.status === 404) {
            this.toastService.error('Ogłoszenie już nie istnieje.');
            this.router.navigate(['/']);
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
          this.router.navigate(['/listing-details', newListing.id], {
            state: { from: this.fromProfile ? 'profile' : 'main' }
          });
        },
        error: (err) => {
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

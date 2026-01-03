import { Routes } from '@angular/router';
import { MainComponent } from './main.component';
import { ListingDetailsComponent } from './listing-details/listing-details.component';
import { ListingFormComponent } from './listing-form/listing-form.component';
import { authGuard } from '../../guards/auth.guard';

export const mainRoutes: Routes = [
    { path: '', component: MainComponent },
    { path: 'listing-details/:id', component: ListingDetailsComponent },
    { path: 'add-listing', component: ListingFormComponent, canActivate: [authGuard] },
    { path: 'edit-listing/:id', component: ListingFormComponent, canActivate: [authGuard] }
];
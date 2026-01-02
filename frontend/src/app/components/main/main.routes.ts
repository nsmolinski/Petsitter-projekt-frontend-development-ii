import { Routes } from '@angular/router';
import { MainComponent } from './main.component';
import { ListingDetailsComponent } from './listing-details/listing-details.component';
export const mainRoutes: Routes = [
    { path: '', component: MainComponent },
    { path: 'listing-details/:id', component: ListingDetailsComponent }
];
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Listing } from '../interfaces/listing.interface';

@Injectable({
    providedIn: 'root'
})
export class ListingsService {
    private apiUrl = 'http://localhost:3000';

    private http = inject(HttpClient);

    public getListings(): Observable<Listing[]> {
        return this.http.get<Listing[]>(`${this.apiUrl}/listings?_expand=user`);
    }

    public getListingById(id: number): Observable<Listing> {
        return this.http.get<Listing>(`${this.apiUrl}/listings/${id}?_expand=user`);
    }

    public addListing(listing: Partial<Listing>): Observable<Listing> {
        return this.http.post<Listing>(`${this.apiUrl}/listings`, listing);
    }

    public updateListing(id: number, listing: Partial<Listing>): Observable<Listing> {
        return this.http.put<Listing>(`${this.apiUrl}/listings/${id}`, listing);
    }

    public deleteListing(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/listings/${id}`);
    }
}

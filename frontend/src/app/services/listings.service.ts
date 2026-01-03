import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, catchError, of } from 'rxjs';
import { Listing } from '../interfaces/listing.interface';

@Injectable({
    providedIn: 'root'
})
export class ListingsService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getListings(): Observable<Listing[]> {
        return this.http.get<Listing[]>(`${this.apiUrl}/listings?_expand=user`).pipe(
            catchError(error => {
                console.error('Błąd pobierania danych:', error);
                return of([]);
            })
        );
    }

    getListingById(id: number): Observable<Listing> {
        return this.http.get<Listing>(`${this.apiUrl}/listings/${id}?_expand=user`);
    }

    addListing(listing: Partial<Listing>): Observable<Listing> {
        return this.http.post<Listing>(`${this.apiUrl}/listings`, listing);
    }

    updateListing(id: number, listing: Partial<Listing>): Observable<Listing> {
        return this.http.put<Listing>(`${this.apiUrl}/listings/${id}`, listing);
    }

    deleteListing(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/listings/${id}`);
    }
}

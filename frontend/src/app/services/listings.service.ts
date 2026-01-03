import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Listing } from '../interfaces/listing.interface';
import { catchError } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class ListingsService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    private handleError(error: HttpErrorResponse) {
        let errorMessage = 'Wystąpił nieoczekiwany błąd.';
        if (error.error instanceof ErrorEvent) {
            errorMessage = `Błąd sieciowy: ${error.error.message}`;
        } else {
            errorMessage = `Błąd backendu (${error.status}): ${error.message}`;
        }
        console.error(errorMessage);
        return throwError(() => error);
    }

    getListings(): Observable<Listing[]> {
        return this.http.get<Listing[]>(`${this.apiUrl}/listings?_expand=user`).pipe(
            catchError(this.handleError)
        );
    }

    getListingById(id: number): Observable<Listing> {
        return this.http.get<Listing>(`${this.apiUrl}/listings/${id}?_expand=user`).pipe(
            catchError(this.handleError)
        );
    }

    addListing(listing: Partial<Listing>): Observable<Listing> {
        return this.http.post<Listing>(`${this.apiUrl}/listings`, listing).pipe(
            catchError(this.handleError)
        );
    }

    updateListing(id: number, listing: Partial<Listing>): Observable<Listing> {
        return this.http.put<Listing>(`${this.apiUrl}/listings/${id}`, listing).pipe(
            catchError(this.handleError)
        );
    }

    deleteListing(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/listings/${id}`).pipe(
            catchError(this.handleError)
        );
    }
}

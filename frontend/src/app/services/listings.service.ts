import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, catchError, of } from 'rxjs';
import { Listing } from '../interfaces/listing.interface';
import { User } from '../interfaces/user.interface';

@Injectable({
    providedIn: 'root'
})
export class ListingsService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getListings(): Observable<Listing[]> {
        return forkJoin({
            listings: this.http.get<Listing[]>(`${this.apiUrl}/listings`),
            users: this.http.get<User[]>(`${this.apiUrl}/users`).pipe(catchError(() => of([])))
        }).pipe(
            map(({ listings, users }) => listings.map(listing => ({
                ...listing,
                user: users.find(u => u.id === listing.userId) || { username: 'Nieznany', email: '', id: 0, date: '', phones: [] } as any
            }))),
            catchError(error => {
                console.error('Błąd pobierania danych:', error);
                return of([]);
            })
        );
    }

    getListingById(id: number): Observable<Listing> {
        return forkJoin({
            listing: this.http.get<Listing>(`${this.apiUrl}/listings/${id}`),
            users: this.http.get<User[]>(`${this.apiUrl}/users`).pipe(catchError(() => of([])))
        }).pipe(
            map(({ listing, users }) => ({
                ...listing,
                user: users.find(u => u.id === listing.userId) || { username: 'Nieznany', email: '', id: 0, date: '', phones: [] } as any
            }))
        );
    }
}

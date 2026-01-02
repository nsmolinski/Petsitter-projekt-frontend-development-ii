import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Listing } from '../interfaces/listing.interface';

@Injectable({
    providedIn: 'root'
})
export class ListingsService {
    private apiUrl = 'http://localhost:3000';

    constructor(private http: HttpClient) { }

    getListings(): Observable<Listing[]> {
        return this.http.get<Listing[]>(`${this.apiUrl}/listings?_expand=user`);
    }

    getListingById(id: number): Observable<Listing> {
        return this.http.get<Listing>(`${this.apiUrl}/listings/${id}?_expand=user`);
    }
}

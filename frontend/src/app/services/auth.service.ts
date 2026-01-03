import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { ToastService } from './toast.service';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:3000';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isLoggedIn$ = this.isLoggedInSubject.asObservable();

    private userSubject = new BehaviorSubject<any>(this.getUserFromStorage());
    public user$ = this.userSubject.asObservable();

    get user(): any {
        return this.userSubject.value;
    }

    constructor(
        private http: HttpClient,
        private toastService: ToastService
    ) { }

    private handleError(error: HttpErrorResponse) {
        console.error(`AuthService Błąd (${error.status}):`, error.message);
        return throwError(() => error);
    }

    private hasToken(): boolean {
        return !!localStorage.getItem('accessToken');
    }

    private getUserFromStorage(): any {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    login(credentials: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
            tap((response: any) => {
                this.isLoggedInSubject.next(true);
                this.userSubject.next(response.user);
                localStorage.setItem('accessToken', response.accessToken);
                localStorage.setItem('user', JSON.stringify(response.user));
            }),
            catchError(this.handleError)
        );
    }

    register(data: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, data).pipe(
            catchError(this.handleError)
        );
    }

    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        this.isLoggedInSubject.next(false);
        this.userSubject.next(null);
        this.toastService.success('Wylogowano pomyślnie!');
    }
}

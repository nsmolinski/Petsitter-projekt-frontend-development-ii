import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { ToastService } from './toast.service';
import { User } from '../interfaces/user.interface';
import { LoginCredentials, LoginResponse, RegisterData, UpdateUserData } from '../interfaces/auth.interface';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:3000';
    private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isLoggedIn$ = this.isLoggedInSubject.asObservable();

    private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
    public user$ = this.userSubject.asObservable();

    get user(): User | null {
        return this.userSubject.value;
    }

    constructor(
        private http: HttpClient,
        private toastService: ToastService
    ) { }

    private hasToken(): boolean {
        return !!localStorage.getItem('accessToken');
    }

    private getUserFromStorage(): User | null {
        const user = localStorage.getItem('user');
        
return user ? JSON.parse(user) as User : null;
    }

    login(credentials: LoginCredentials): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
            tap((response: LoginResponse) => {
                this.isLoggedInSubject.next(true);
                this.userSubject.next(response.user);
                localStorage.setItem('accessToken', response.accessToken);
                localStorage.setItem('user', JSON.stringify(response.user));
            })
        );
    }

    register(data: RegisterData): Observable<User> {
        return this.http.post<User>(`${this.apiUrl}/register`, data);
    }

    updateUser(userId: number, userData: UpdateUserData): Observable<User> {
        return this.http.patch<User>(`${this.apiUrl}/users/${userId}`, userData).pipe(
            tap((updatedUser: User) => {
                const currentUser = this.userSubject.value;
                const mergedUser: User = { ...currentUser, ...updatedUser } as User;
                this.userSubject.next(mergedUser);
                localStorage.setItem('user', JSON.stringify(mergedUser));
            })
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

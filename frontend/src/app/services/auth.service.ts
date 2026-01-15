import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl + '/auth';
    private tokenKey = 'authToken';
    private userKey = 'authUser';

    private currentUserSubject: BehaviorSubject<any>;
    public currentUser: Observable<any>;

    constructor(private http: HttpClient) {
        const savedUser = localStorage.getItem(this.userKey);
        this.currentUserSubject = new BehaviorSubject<any>(savedUser ? JSON.parse(savedUser) : null);
        this.currentUser = this.currentUserSubject.asObservable();
    }

    public get currentUserValue(): any {
        return this.currentUserSubject.value;
    }

    login(username: string, password: string): Observable<string> {
        return this.http.post(this.apiUrl + '/token', { username, password }, { responseType: 'text' })
            .pipe(tap(token => {
                localStorage.setItem(this.tokenKey, token);
                // Decode token or fetch user details here. For now, mocking user object
                const user = { username };
                localStorage.setItem(this.userKey, JSON.stringify(user));
                this.currentUserSubject.next(user);
            }));
    }

    register(user: any): Observable<any> {
        return this.http.post(this.apiUrl + '/register', user);
    }

    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
        this.currentUserSubject.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}

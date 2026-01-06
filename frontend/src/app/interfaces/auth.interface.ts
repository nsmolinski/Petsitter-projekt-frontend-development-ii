import { User } from './user.interface';

export interface LoginCredentials {
    readonly email: string;
    readonly password: string;
}

export interface LoginResponse {
    readonly accessToken: string;
    readonly user: User;
}

export interface RegisterData {
    readonly username: string;
    readonly email: string;
    readonly password: string;
    readonly date: string;
    readonly phones: readonly {
        readonly country: string;
        readonly phone_number: string;
    }[];
}

export interface UpdateUserData {
    readonly username?: string;
    readonly email?: string;
    readonly date?: string;
    readonly phones?: readonly {
        readonly country: string;
        readonly phone_number: string;
    }[];
}


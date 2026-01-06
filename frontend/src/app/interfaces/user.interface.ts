export interface Phone {
    readonly country: string;
    readonly phoneNumber: string;
}

export interface User {
    readonly id: number;
    readonly username: string;
    readonly email: string;
    readonly date: string;
    readonly phones: readonly Phone[];
}

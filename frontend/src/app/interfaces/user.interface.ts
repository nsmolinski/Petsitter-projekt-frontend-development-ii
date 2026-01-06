export interface Phone {
    readonly country: string;
    readonly phone_number: string;
}

export interface User {
    readonly id: number;
    readonly username: string;
    readonly email: string;
    readonly date: string;
    readonly phones: readonly Phone[];
}

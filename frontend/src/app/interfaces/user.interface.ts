export interface User {
    id: number;
    username: string;
    email: string;
    date: string;
    phones: {
        country: string;
        phone_number: string;
    }[];
}

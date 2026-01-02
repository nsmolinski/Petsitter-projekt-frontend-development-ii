export interface Listing {
    id: number;
    description: string;
    type: string;
    userId: number;
    date: string;
    details: string;
    user: {
        username: string;
        email: string;
        date: string;
        phones: {
            country: string;
            phone_number: string;
        }[];
    };
}

export interface Listing {
    id: number;
    description: string;
    type: string;
    userId: number;
    user?: {
        username: string;
    };
}

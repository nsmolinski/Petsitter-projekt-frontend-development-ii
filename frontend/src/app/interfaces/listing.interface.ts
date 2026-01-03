import { User } from './user.interface';

export interface Listing {
    id: number;
    description: string;
    type: string;
    userId: number;
    date: string;
    price: number;
    details: string;
    user?: User;
}

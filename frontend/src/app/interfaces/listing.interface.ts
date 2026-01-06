import { User } from './user.interface';

export interface Listing {
    readonly id: number;
    readonly description: string;
    readonly type: string;
    readonly userId: number;
    readonly date: string;
    readonly price: number;
    readonly details: string;
    readonly user?: User;
}

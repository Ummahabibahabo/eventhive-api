export interface ISignup {
    name: string;
    email: string;
    password: string;
    role?: "attendee" | "organizer";
}

export interface ILogin {
    email: string;
    password: string;
}
export interface IEvent {
    title: string;
    description: string;
    category: string;
    date: string;
    location: string;
    total_seats: number;
    price: number;
}
export type UserRole = "attendee" | "organizer";
export interface Address {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

export interface Package {
    weight: number;
    length: number;
    width: number;
    height: number;
}

export interface RateRequest {
    origin: Address;
    destination: Address;
    packages: Package[];
    serviceLevel?: string; // "Ground", "2nd Day Air"
}

export interface RateQuote {
    carrier: string; // e.g. "UPS"
    service: string; // e.g. "Ground"
    cost: number; // in USD
    estimatedDays: number;
}
import { Stats } from "node:fs";

export class CarrierError extends Error {
    public readonly type: string;
    public readonly carrier?: string;
    public readonly statusCode?: number;

    constructor(message: string, type: string, carrier?: string, statusCode?: number) {
        super(message);
        this.name = "CarrierError";
        this.type = type;
        this.carrier = carrier
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class AuthError extends CarrierError {
    constructor(message: string, carrier?: string) {
        super(message, "AUTH_ERROR", carrier, 401);
        this.name = "AuthError";
    }
}

export class RateLimitError extends CarrierError {
    constructor(message: string, carrier?: string) {
        super(message, "RATE_LIMIT_ERROR", carrier, 429);
        this.name = "RateLimitError";
    }
}

export class ValidationError extends CarrierError {
    constructor(message: string, carrier?: string) {
        super(message, "VALIDATION_ERROR", carrier, 400);
        this.name = "ValidationError";
    }
}

export class CarrierApiError extends CarrierError {
    constructor(message: string, carrier?: string, statusCode?: number) {
        super(message, "CARRIER_API_ERROR", carrier, statusCode);
        this.name = "CarrierApiError";
    }
}

export class TimeoutError extends CarrierError {
    constructor(message: string, carrier?: string) {
        super(message, "TIMEOUT_ERROR", carrier);
        this.name = "TimeoutError";
    }
}
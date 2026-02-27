import { HttpClient } from "../../http/http-client.interface";

export interface UpsRateRequestPaylod {
    RateRequest: any;
}

export interface UpsRateResponsePaylod {
    RateResponse: {
        RateShipment: Array<{
            Service: {Code: string; Description: string};
            TotalCharges: {CurrencyCode: string; MonetaryValue: string};
        }>;
    };
}

export class UpsClient {
    constructor(private http: HttpClient, private baseUrl: string) {}

    async getRates(payload: UpsRateRequestPaylod, token: string): Promise<UpsRateResponsePaylod>{
        const url = `${this.baseUrl}/rest/Rate`;
        const headers = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        };
        return this.http.post<UpsRateResponsePaylod>(url, payload, headers);
    }
}
import { UpsAuth } from "../../src/carriers/ups/ups.auth";
import { UpsClient } from "../../src/carriers/ups/ups.client";
import { UpsCarrier } from "../../src/carriers/ups/ups.carrier";
import { RateService } from "../../src/service/rate-service";
import { RateRequest } from "../../src/domain/models";
import { CarrierApiError, ValidationError } from "../../src/domain/errors";

// Stub HttpClient
class StubHttpClient {

    async post<T>(url: string, body: any, headers?: Record<string, string>): Promise<T> {
        if(url.includes("oauth")) {
            return {access_token: "stub-token", token_type: "Bearer", expires_in: 3600} as any;
        }

        return {
            RateResponse: {
                RatedShipment: [
                    {
                        Service: { Code: "03", Description: "Ground"},
                        TotalCharges: { CurrencyCode: "USD", MonetaryValue: "12.50"}
                    }
                ]
            }
        } as any;
    }

    async get<T>(url: string, headers?: Record<string, string>): Promise<T> {
        throw new Error("GET not used in this test");
    }
}

describe("UPS Carrier Integration (stubbed)", () => {
    const http = new StubHttpClient();
    const auth = new UpsAuth("dummy-client", "dummy-secret", "https://stub.oauth.url", http);
    const client = new UpsClient(http, "https://stub.ups.url");
    const upsCarrier = new UpsCarrier(auth, client);
    const service = new RateService(upsCarrier);

    const validRequest: RateRequest = {
        origin: { street: "123 Main St", city: "NYC", state: "NY", postalCode: "10001", country: "US"},
        destination: { street: "456 Elm St", city: "LA", state: "CA", postalCode: "90001", country: "US"},
        packages: [{weight: 2, length: 3, width: 4, height: 5}]
    };

    it("should return normalized RateQuote", async () => {
        const rates = await service.getRates(validRequest);
        expect(rates.length).toBe(1);
        expect(rates[0].carrier).toBe("UPS");
        expect(rates[0].service).toBe("Ground");
        expect(rates[0].cost).toBe(12.5);
    });

    it("should throw ValidationError on invalid request", async () => {
        const invalid = {...validRequest, packages: []};
        await expect(service.getRates(invalid as any)).rejects.toThrow(ValidationError)
    });

    it("should throw CarrierApiError if carrier fails", async () => {
        upsCarrier.getRates = async () => {throw new Error("UPS API temporarily down");};
        await expect(service.getRates(validRequest)).rejects.toThrow(CarrierApiError);
    });
})
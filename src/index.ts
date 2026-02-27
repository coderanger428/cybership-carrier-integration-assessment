import dotenv from "dotenv";
dotenv.config();

import { RateService } from "./service/rate-service";
import { UpsAuth } from "./carriers/ups/ups.auth";
import { UpsClient } from "./carriers/ups/ups.client";
import { UpsCarrier } from "./carriers/ups/ups.carrier";
import { RateRequest } from "./domain/models";

// Stubbed HTTP client for demo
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

async function main() {
  const http = new StubHttpClient();
  const auth = new UpsAuth(process.env.UPS_CLIENT_ID!, process.env.UPS_CLIENT_SECRET!, process.env.UPS_OAUTH_URL!, http);
  const client = new UpsClient(http, process.env.UPS_API_URL!);
  const carrier = new UpsCarrier(auth, client);
  const service = new RateService(carrier);

  const request: RateRequest = {
    origin: { street: "123 Main St", city: "NYC", state: "NY", postalCode: "10001", country: "US" },
    destination: { street: "456 Elm St", city: "LA", state: "CA", postalCode: "90001", country: "US" },
    packages: [{ weight: 2, length: 10, width: 5, height: 4 }]
  };

  try {
    const rates = await service.getRates(request);
    console.log("Rates:", rates);
  } catch (err) {
    console.error(err);
  }
}

main();
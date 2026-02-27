import { Carrier } from "../carriers/carrier.interface";
import { RateQuote, RateRequest, RateRequestSchema } from "../domain/models";
import { ValidationError, CarrierApiError } from "../domain/errors";

export class RateService {
    constructor(private carrier: Carrier) {}

    async getRates(request: RateRequest): Promise<RateQuote[]> {
        // 1. validate request
        try {
            RateRequestSchema.parse(request);
        } catch(err: any) {
            throw new ValidationError(err.message);
        }

        // 2. call carrier.getRates() & handle errors
        try {
            const rates = await this.carrier.getRates(request);
            return rates;
        } catch(err: any) {
            if(err instanceof CarrierApiError) throw err;
            throw new CarrierApiError(err.message, "Unknown");
        }
    }
}
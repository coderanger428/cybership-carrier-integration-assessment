import { Carrier } from "../carriers/carrier.interface";
import { RateQuote, RateRequest } from "../domain/models";

class RateService {
    constructor(private carrier: Carrier) {}

    async getRates(request: RateRequest): Promise<RateQuote[]> {
        // 1. validate request

        // 2. call carrier.getRates()

        // 3. handle errors

        return this.carrier.getRates(request);
    }
}
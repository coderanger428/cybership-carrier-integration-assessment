import { RateRequest, RateQuote } from "../domain/models";

export interface Carrier {
    /**
     * Fetch shipping rates for a given request.
     * @param request - internal RateRequest model
     * @returns array of normalized RateQuote
     */
    getRates(request: RateRequest): Promise<RateQuote[]>;
}
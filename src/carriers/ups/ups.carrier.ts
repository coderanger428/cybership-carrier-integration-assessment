import { Carrier } from "../carrier.interface";
import { RateRequest, RateQuote } from "../../domain/models";
import { UpsAuth } from "./ups.auth";
import { UpsClient } from "./ups.client";
import { UpsMapper } from "./ups.mapper";
import { CarrierApiError } from "../../domain/errors";

export class UpsCarrier implements Carrier {
    constructor(private auth: UpsAuth, private client: UpsClient){}

    async getRates(request: RateRequest): Promise<RateQuote[]> {
        try {
            const token = await this.auth.getToken();
            const upsPayload = UpsMapper.toUpsRequest(request);
            const response = await this.client.getRates(upsPayload, token);
            return UpsMapper.fromUpsResponse(response);
        } catch(err: any) {
            throw new CarrierApiError(err.message, "UPS");
        }
    }
}
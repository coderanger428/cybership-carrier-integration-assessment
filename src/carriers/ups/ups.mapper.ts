import { RateRequest, RateQuote, RateRequestSchema } from "../../domain/models";

export class UpsMapper {
    static toUpsRequest(request: RateRequest): any {
        return {
            RateRequest: {
                Shipment: {
                    Shipper: {Address: request.origin},
                    ShipTo: {Address: request.destination},
                    ShipFrom: {Address: request.origin},
                    Package: request.packages.map((p) => ({
                        PackageType: {Code: "02"},
                        Dimensions: {Length: p.length, Width: p.width, Height: p.height},
                        PackageWeight: {Weight: p.weight}
                    }))
                }
            }
        }
    }

    static fromUpsResponse(response: any): RateQuote[] {
        return response.RateResponse.RatedShipment.map((r: any) => ({
            carrier: "UPS",
            service: r.Service.Description,
            cost: parseFloat(r.TotalCharges.MonetaryValue),
            estimatedDays: r.GuaranteedDaysToDelivery ?? 3
        }))
    }
}
import { z } from "zod";

export const AddressSchema = z.object({
    street: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().length(2),
});
export type Address = z.infer<typeof AddressSchema>;

export const PackageSchema = z.object({
    weight: z.number().positive(),
    length: z.number().positive(),
    width: z.number().positive(),
    height: z.number().positive(),
});
export type Package = z.infer<typeof PackageSchema>;

export const RateRequestSchema = z.object({
    origin: AddressSchema,
    destination: AddressSchema,
    packages: z.array(PackageSchema).min(1),
    serviceLevel: z.string().optional(), // "Ground", "2nd Day Air"
});
export type RateRequest = z.infer<typeof RateRequestSchema>;

export const RateQuoteSchema = z.object({
    carrier: z.string(), // e.g. "UPS"
    service: z.string(), // e.g. "Ground"
    cost: z.number().nonnegative(), // in USD
    estimatedDays: z.number().int().positive(),
});
export type RateQuote = z.infer<typeof RateQuoteSchema>;

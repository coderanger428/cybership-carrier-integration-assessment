# Cybership Carrier Integration Service - Home Task

## Overview
This service provides a backend integration with shipping carriers to fetch real-time rates.  
Currently, it includes a stubbed UPS Rating API implementation. The design is modular to allow adding other carriers (FedEx, DHL, USPS) and operations (label purchase, tracking, address validation) without modifying existing code.

## Architecture & Design
- Domain Models: Strongly typed TypeScript interfaces (RateRequest, RateQuote, Address, Package) with runtime validation using Zod.
- Carrier Interface: Abstracts carrier operations. Any new carrier can implement this interface without changing the service.
- UPS Implementation:
  - UpsAuth handles OAuth 2.0 client-credentials flow (token acquisition, caching, refresh).
  - UpsClient constructs requests and parses stubbed responses.
  - UpsCarrier maps UPS responses into internal RateQuote objects and wraps errors as CarrierApiError.
- Service Layer: RateService validates requests, calls the carrier, and returns normalized rates.
- Error Handling: Structured errors: ValidationError for input validation, CarrierApiError for external failures.
- Testing: Integration tests cover request mapping, response parsing, auth lifecycle, and error handling using stubbed HTTP responses.
- CI/CD: GitHub Actions workflow builds TypeScript and runs Jest tests on every push or pull request.

## Installation
Run the following commands:
1. git clone https://github.com/coderanger428/cybership-carrier-integration-assessment.git
2. cd cybership-carrier-integration-assessment
3. npm install
4. Copy .env.example to .env and populate values

## Running Tests
Run `npm test` to execute all Jest integration tests.

## Building the Project
Run `npm run build` to compile TypeScript from src/ to dist/.

## Running Demo / CLI
Run `ts-node src/index.ts` to execute a sample RateRequest. Example stubbed output:
Carrier: UPS, Service: Ground, Cost: 12.5 USD

## Future Improvements
- Add support for other carriers: FedEx, DHL, USPS.
- Implement additional operations: label purchase, shipment tracking, address validation.
- Add caching, logging, and retry strategies.
- Replace stubbed HTTP with real UPS API integration.
- Expand test coverage with more edge cases.
- Include estimated delivery days from UPS or other carriers.

## Environment Variables
UPS_CLIENT_ID=dummy  
UPS_CLIENT_SECRET=dummy  
UPS_OAUTH_URL=https://stub.oauth.url  
UPS_API_URL=https://stub.ups.url

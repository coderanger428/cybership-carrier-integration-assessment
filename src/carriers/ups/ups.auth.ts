import { HttpClient } from "../../http/http-client.interface";
import { AuthError } from "../../domain/errors";

interface TokenResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
}

export class UpsAuth {
    private token?: string;
    private expiry?: number;

    constructor(private clientId: string, private clientSecret: string, private oauthUrl: string, private http: HttpClient) {}

    async getToken(): Promise<string> {
        const now = Date.now() / 1000;
        if (this.token && this.expiry && now < this.expiry - 30) {
            // reuse cached token if still valid (30s buffer)
            return this.token;
        }

        return this.fetchToken();
    }

    private async fetchToken(): Promise<string> {
        try {
            const body = new URLSearchParams();
            body.append("grant_type", "client_credentials");
            body.append("client_id", this.clientId);
            body.append("client_secret", this.clientSecret);

            const response: TokenResponse = await this.http.post<TokenResponse>(this.oauthUrl, body.toString(), {
                "Content-Type": "application/x-www-form-urlencoded"
            });

            if(!response.access_token || !response.expires_in) {
                throw new AuthError("Invalid token response from UPS", "UPS");
            }

            this.token = response.access_token;
            this.expiry = (Date.now() / 1000) + response.expires_in;
            return this.token;
        } catch(err: any) {
            throw new AuthError(`Failed to acquire UPS token: ${err.message}`, "UPS");
        }
    }
}
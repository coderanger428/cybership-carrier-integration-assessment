import axios, { AxiosInstance } from "axios";
import { HttpClient } from "./http-client.interface";

export class AxiosHttpClient implements HttpClient {
    private client: AxiosInstance;

    constructor(timeoutMs: number = 5000) {
        this.client = axios.create({ timeout: timeoutMs });
    }

    async get<T>(url: string, headers: Record<string, string> = {}): Promise<T> {
        const resp = await this.client.get<T>(url, { headers });
        return resp.data;
    }

    async post<T>(url: string, body: any, headers: Record<string, string> = {}): Promise<T> {
        const resp = await this.client.post<T>(url, body, { headers });
        return resp.data;
    }
}
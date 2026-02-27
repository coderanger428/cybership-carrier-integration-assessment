// basic http client interface
export interface HttpClient {
    post<T>(url: string, body: any, headers?: Record<string, string>): Promise<T>;
    get<T>(url: string, headers?: Record<string, string>): Promise<T>;
}
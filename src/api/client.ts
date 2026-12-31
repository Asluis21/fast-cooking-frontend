import { ApiError } from "../classes/ApiError";

const baseURL = import.meta.env.VITE_BASE_URL ?? "http://localhost:8080";

export function apiFetch<T>(path : string, options?:RequestInit):Promise<T>{

    return fetch(`${baseURL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers
        }
    }).then(async r => 
    {
        if(!r.ok) {
            const data = await r.json().catch(() => null);
            throw new ApiError(r.status, data);
        }

        // 204 No Content (typical for DELETE/PUT) has no body to parse
        if(r.status === 204) return undefined as T;
        return r.json();
    });
}
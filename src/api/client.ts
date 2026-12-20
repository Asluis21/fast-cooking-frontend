import { ApiError } from "../classes/ApiError";

const baseURL = import.meta.env.VITE_BASE_URL ?? "http://localhost:8080";

console.log(baseURL);

export function apiFetch<T>(path : string):Promise<T>{

    return fetch(`${baseURL}${path}`).then(async r => 
    {
        if(!r.ok) {
            const data = await r.json().catch(() => null);
            throw new ApiError(r.status, data);
        }
        return r.json();
    });
}
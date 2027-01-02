//import { api } from "../api/client"

import { apiFetch } from "../api/client";

export interface PageResponse{
    
    content: DishResponse[],
    page: number,
    size: number,
    totalElements: number,
    totalPages: number
}

export interface DishResponse {

    id:number,
    name:string,
    region:string,
    description: string | null
    preparationTime: string   // ISO duration, e.g. "PT1M"


}

export interface DishRequest {
    name:string,
    region:string,
    description: string | null
    preparationTime: string   // ISO duration, e.g. "PT1M"

}


export const dishService = {

    getAll:(
        currentPage: number) => apiFetch<PageResponse>(`/dishes?${
            new URLSearchParams({
            page: currentPage.toString(),
            size: "10"
        })
    }`),

    findById:(id : number) => apiFetch<DishResponse>(`/dishes/${id}`),
    save:(dish : DishRequest, id?: number) => 
        id 
            ? apiFetch<DishResponse>(`/dishes/${id}`, {method:"PUT", body: JSON.stringify(dish)})
            : apiFetch<DishResponse>(`/dishes`, {method: "POST", body:JSON.stringify(dish)}), 
    
};
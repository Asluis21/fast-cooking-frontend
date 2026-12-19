//import { api } from "../api/client"

import { apiFetch } from "../api/client";

export interface DishResponse {
    id:number,
    name:string,
    description:string,
    region:string,
}

export const dishService = {

    getAll:() => apiFetch<DishResponse[]>("/dishes")

};
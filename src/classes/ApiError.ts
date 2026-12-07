export class ApiError extends Error{
    status: number;
    data:unknown;


    constructor(status: number, data: unknown){
        super(`Request failed with status ${status}`);
        this.status = status;
        this.data = data;
    }
}
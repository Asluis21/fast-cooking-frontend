import {dishService } from "../service/dishService"
import { ApiError } from "../classes/ApiError";
import { useQuery } from "@tanstack/react-query";
import { Card } from "../components/Card";
import { Title } from "../components/Title";
import { Link } from "../components/Link";
import { FaPlus } from "react-icons/fa";


export function DishesPage(){

    const {data, isPending, error} = useQuery({
        queryKey: ["dishes"],
        queryFn: dishService.getAll,
    })


    if(isPending){
        return <p>Loading...</p>
    }

    if(error){

        if(error instanceof ApiError && error.status === 404) return <p>Not found</p>
        else if(error instanceof ApiError) return <p>Server error, try later</p>
        else return <p>Can't reach the server</p> 
    }

    if(data.length === 0) {
        return <p>No dishes available</p>
    }

    console.log(data);

    return (
        <>

        <div className="row mt-4">
            <Title 
                text="Dishes" 
                subtitle="Every dish fast and easy to you"/>
        
        </div>
        
        <div className="row my-4">
            <div className="col-12">
                <div className="d-flex justify-content-end">
                    <Link 
                        text="Create new Dish" 
                        buttonMode={true}
                        icon={FaPlus} 
                        redirectTo={"/dish/create"} />
                </div>
            </div>
        </div>

        <div className="row g-3">

            
            {data.map(d => (
            
                <div className="col-12 col-sm-6 col-md-4" key={d.id}>
                    <Card 
                        title={d.name} 
                        description={d.description ?? ""}
                        region={d.region.charAt(0) + d.region.substring(1).toLowerCase()}
                        redirectTo={`/dish/${d.id}`}
                        /> 
                </div>
            ))}
        </div>

        </>
    )
}
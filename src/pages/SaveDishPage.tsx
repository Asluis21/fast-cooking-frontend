import { useState } from "react";
import { InputText } from "../components/InputText";
import { Select } from "../components/Select";
import { TimePicker } from "../components/TimePicker";
import { Title } from "../components/Title";

export function SaveDishPage(){

    const regions = ["COSTA", "SIERRA", "SELVA"];
    const [preparationTime, setPreparationTime] = useState("00:30")
    const [region, setRegion] = useState("")
    const [dishName, setDishName] = useState("")

    return (
        <>
            <div className="row py-5">
                <div className="col-12">
                    <Title 
                        text="Create a new dish"
                        subtitle="Share with the whole community your favorite dish"
                    ></Title>
                </div>
            </div>

            <div className="row pb-4">
                <div className="col-12">
                    <InputText
                        label="Dish name"
                        name="name"
                        autofocus={true}
                        onChange={setDishName}
                        value={dishName}
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-12 col-sm-6">
                    <Select
                        name="region"
                        label="region"
                        items={regions}
                        onChange={setRegion}
                        value={region}
                    />
                </div>
                
                <div className="col-12 col-sm-6">
                    
                    <TimePicker
                        label="preparation time"
                        name="preparation-time"
                        onChange={setPreparationTime}
                        value={preparationTime}
                    />
                </div>
            </div>
        </>
    )
}
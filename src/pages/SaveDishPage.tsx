import { useEffect, useState } from "react";
import { InputText } from "../components/InputText";
import { Select } from "../components/Select";
import { TimePicker } from "../components/TimePicker";
import { Title } from "../components/Title";
import { InputTextArea } from "../components/InputTextArea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dishService, type DishRequest } from "../service/dishService";
import { useNavigate, useParams } from "react-router-dom";
import { durationToTime, textHelper, timeToDuration } from "../helper/TextHelper";
import { Button } from "../components/Button";
import { TabView } from "../components/TabView";
import { TabItem } from "../components/TabItem";

export function SaveDishPage(){

    const regions                               = ["COSTA", "SIERRA", "SELVA"];
    const [dishName, setDishName]               = useState("");
    const [preparationTime, setPreparationTime] = useState("00:30");
    const [region, setRegion]                   = useState("");
    const [description, setDescription]         = useState("");

    const { id } = useParams();
    const isEdit = !!id;
    const isValid = dishName.trim() !== "" && region !== ""


    const queryClient   = useQueryClient();
    const navigate      = useNavigate();

    const {data, isPending, error} = useQuery({
        queryKey:["dish", id],
        queryFn: () => dishService.findById(Number(id)),
        enabled: !!id
    })

    const { 
        mutate, 
        isPending: isSaving,
        error   : saveError 
    } = useMutation({
        mutationFn: async (request : DishRequest) => {
            if (isEdit) {
                return dishService.save(request, Number(id));
            }

            return dishService.save(request);

            
        },

        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["dishes"]});

            if (isEdit) {
                queryClient.invalidateQueries({ queryKey: ["dish", id]});
            }
            
            navigate("/dishes");
        },

        onError: (error) => {
            console.error("Error saving dish", error);
        }
    })

    const handleSave = () => {
        const request: DishRequest = {
            name: dishName,
            region,
            description,
            preparationTime: timeToDuration(preparationTime)
        };

        mutate(request);
    };

    useEffect(() => {
        if(data){
            setDishName(data.name);
            setRegion(data.region);
            setDescription(data.description ?? "");
            setPreparationTime(durationToTime(data.preparationTime));
        }
    }, [data])

    if(isEdit && isPending){
        return <p>Loading...</p> 
    }    

    return (
        <>
            <div className="row py-5">
                <div className="col-12">
                    <Title 
                        text={isEdit ? "Edit dish" : "Create a new dish"}        
                        subtitle="Share with the whole community your favorite dish"
                    ></Title>
                </div>
            </div>

            <TabView>
                <TabItem 
                    title="Main Details"
                    idTab="main-detais">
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

                        <div className="row pb-4">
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

                        <div className="row pb-4">
                            <div className="col-12">
                                <InputTextArea
                                    label="description"
                                    name="description"
                                    onChange={setDescription}
                                    value={description}
                                />
                            </div>
                        </div>

                        <div className="row pb-4">
                            <div className="col-12">
                                {(saveError || error) && (
                                    <p className="text-danger">{(saveError ?? error)?.message}</p>
                                )}
                                <Button
                                    text={isSaving ? "Saving..." : isEdit ? "Save changes" : "Create Dish"}
                                    onClick={handleSave}
                                    disabled={isSaving || !isValid}
                                />
                            </div>
                        </div>
                    </TabItem>

                    <TabItem 
                        idTab="recipe"
                        title={textHelper("recipe")}>
                            WORKIGN ON IT
                    </TabItem>
            </TabView>
        </>
    )
}
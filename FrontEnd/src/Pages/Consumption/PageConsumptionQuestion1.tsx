import { useRef, useEffect, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import ConsumptionKeys from "../../Storage/ConsumptionKeys.json";
import GeneralKeys from "../../Storage/GeneralKeys.json";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageConsumptionQuestion1 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");
    
    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    const getLastQuestion = () => {

        let listQuestion:Array<string> = [];

        listQuestion = JSON.parse(localStorage.getItem(EnergyKeys.questions.opcions) || "[]");
        let lastOption:string = "";
        if(listQuestion.length > 0){
            changeOptions();
            lastOption = listQuestion[listQuestion.length - 1];
        }

        listQuestion = JSON.parse(localStorage.getItem(EnergyKeys.questions.opcionsPrevious) || "[]");

        if(listQuestion.length > 0){
            changeOptions();
            lastOption = listQuestion[listQuestion.length - 1]

        }
        let route = "";
        switch (lastOption.trim()) {
            case "Cocina de leña":{
                route = "/energyQuestion2";
                break;
            }
            case "Cocina de gas":{
                route = "/energyQuestion4";
                break;
            }
            case "Cocina eléctrica":{
                route = "/energyQuestion10";
                break;
            }
            default:{
                route = "/generalquestion";
                break;
            }
        }
        navigate(route);

    };

    const changeOptions = () =>{
        try {
            const selectedOptionsStr = localStorage.getItem(EnergyKeys.questions.opcions);
            const previousOptionsStr = localStorage.getItem(EnergyKeys.questions.opcionsPrevious);

            // Si previousOptionsStr no existe o está vacío
            if (!previousOptionsStr || JSON.parse(previousOptionsStr).length === 0) {
                return;
            }

            if (selectedOptionsStr && previousOptionsStr) {
                // Convertir las strings a arrays
                const selectedOptions = JSON.parse(selectedOptionsStr);
                const previousOptions = JSON.parse(previousOptionsStr);

                if (previousOptions.length > 0) {
                    // Obtener la última opción del array previousOptions
                    const lastOption = previousOptions[previousOptions.length - 1];

                    // Crear un nuevo array para selectedOptions con la última opción añadida
                    const newSelectedOptions = [...selectedOptions, lastOption];

                    // Crear un nuevo array para previousOptions sin la última opción
                    const newPreviousOptions = previousOptions.slice(0, -1);

                    // Guardar los nuevos arrays en localStorage
                    localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(newSelectedOptions));
                    localStorage.setItem(EnergyKeys.questions.opcionsPrevious, JSON.stringify(newPreviousOptions));
                }
            }
            
        } catch (error) {
            console.error(error);
            navigate("/generalquestion");
        }
    }
    // Colocar -1 indicando que no se ha seleccionado ningún valor
    const beefConsumption = useRef<number>(-1);
    const cO2BeefPerDay: number = 4.32;

    const getHouseholdMembers = (): number => {
        const householdMembers = Number(JSON.parse(localStorage.getItem(GeneralKeys.householdMembers) || "1"));
        return isNaN(householdMembers) ? 1 : householdMembers;
    };

    const quantityPersonHome: number = getHouseholdMembers();
    const quantityWeeks: number = 52;

    const handleCheckboxChange = (value: string): void => {
        setSelectedOption((prevState) => (prevState === value ? "" : value));
    };

    const changeBeefConsumption = (dayPerWeek: number) => {

        beefConsumption.current = (cO2BeefPerDay * dayPerWeek) * quantityPersonHome * quantityWeeks;
    };

    const storeBeefConsumption = (beefConsumption: number) => {
        localStorage.setItem(ConsumptionKeys.questions.beef, JSON.stringify(beefConsumption));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Con qué frecuencia se consume carne de res en su hogar?" />
            <div className="space-y-2 mt-3">
                {[
                    "Nunca",
                    "1 día por semana",
                    "2 días a la semana",
                    "3 días a la semana",
                    "4 días a la semana",
                    "5 días a la semana",
                    "6 días a la semana",
                    "7 días a la semana",
                ].map((option, index) => (
                    <div key={index}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedOption === option
                            ? "bg-green-100 border-green-500" // Estilo cuando está seleccionado
                            : "bg-white border-gray-300" // Estilo por defecto
                    }`}>
                        <input
                          className="form-radio h-5 w-5 text-green-600 mr-4 accent-green-600"
                            type="radio"
                            id={option}
                            checked={selectedOption === option}
                            onChange={() => {
                                handleCheckboxChange(option);
                                changeBeefConsumption(index);
                            }}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion
                text="Anterior"
                onClick={getLastQuestion}
            />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
                    if (beefConsumption.current < 0) {
                        // Mostrar notificación de error con Sonner
                        toast.error("Por favor selecciona una opción", {
                            position: "top-center",
                            duration: 3000,
                            style: {
                                background: "#FF4D4D", // Fondo rojo
                                color: "#FFFFFF", // Texto blanco
                                borderRadius: "8px",
                                padding: "16px",
                                boxShadow: "0 4px 6px rgba(255, 77, 77, 0.2)",
                            },
                        });
                        return;
                    }

                    storeBeefConsumption(beefConsumption.current);
                    navigate("/consumption2");
                }}
            />
           
             </div>
             </div>
        </div>
    );
};



export default PageConsumptionQuestion1;
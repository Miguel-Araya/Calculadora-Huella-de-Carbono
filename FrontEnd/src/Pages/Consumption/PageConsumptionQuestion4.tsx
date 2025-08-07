import { useEffect, useRef, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import ConsumptionKeys from "../../Storage/ConsumptionKeys.json";
import GeneralKeys from "../../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageConsumptionQuestion4 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Colocar -1 indicando que no se ha seleccionado ningún valor
    const chickenConsumption = useRef<number>(-1);
    const cO2ChickenPerDay: number = 0.534;

    const getHouseholdMembers = (): number => {
        const householdMembers = Number(JSON.parse(localStorage.getItem(GeneralKeys.householdMembers) || "1"));
        return isNaN(householdMembers) ? 1 : householdMembers;
    };

    const quantityPersonHome: number = getHouseholdMembers();
    const daysPerYear: number = 365;

    const handleCheckboxChange = (value: string) => {
        setSelectedOption((prevState) => (prevState === value ? "" : value));
    };

    const changeChickenConsumption = (dayPerWeek: number) => {
        chickenConsumption.current = (cO2ChickenPerDay * dayPerWeek) * quantityPersonHome * daysPerYear;
    };

    const storeChickenConsumption = (chickenConsumption: number) => {
        localStorage.setItem(ConsumptionKeys.questions.chicken, JSON.stringify(chickenConsumption));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            {/* Componente Toaster para mostrar las notificaciones */}
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Con qué frecuencia se consume carne de pollo en su hogar?" />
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
                                changeChickenConsumption(index);
                            }}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion
                text="Anterior"
                onClick={() => {
                    navigate("/consumption3");
                }}
            />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
                    if (chickenConsumption.current < 0) {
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

                    storeChickenConsumption(chickenConsumption.current);
                    navigate("/consumption5");
                }}
            />
            </div>
           </div>
        </div>
    );
};

export default PageConsumptionQuestion4;
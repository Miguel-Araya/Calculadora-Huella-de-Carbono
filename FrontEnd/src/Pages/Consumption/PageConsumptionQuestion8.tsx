import { useEffect, useRef, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import ConsumptionKeys from "../../Storage/ConsumptionKeys.json";
import GeneralKeys from "../../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageConsumptionQuestion8 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Colocar -1 indicando que no se ha seleccionado ningún valor
    const milkConsumption = useRef<number>(-1);

    const getHouseholdMembers = (): number => {
        const householdMembers = Number(JSON.parse(localStorage.getItem(GeneralKeys.householdMembers) || "1"));
        return isNaN(householdMembers) ? 1 : householdMembers;
    };

    const quantityPersonHome: number = getHouseholdMembers();
    const cO2MilkPerLiter: number = 0.988;
    const averageLitersOfMilkDaily: number = 0.75;
    const quantityWeeks = 52;

    const handleCheckboxChange = (value: string) => {
        setSelectedOption((prevState) => (prevState === value ? "" : value));
    };

    const changeMilkConsumption = (dayPerWeek: number) => {
        milkConsumption.current =
            cO2MilkPerLiter * averageLitersOfMilkDaily * dayPerWeek * quantityPersonHome * quantityWeeks;
    };

    const storeMilkConsumption = (milkConsumption: number) => {
        // Esta es la última pregunta relacionada con consumo, por lo tanto
        // Aquí se debe almacenar el valor total del consumo, de las respuestas anteriores relacionadas
        let totalConsumption: number = 0;

        // Se excluye la pregunta actual, ya que esta se almacena en la variable milkConsumption
        Object.values(ConsumptionKeys.questions).forEach((item) => {
            const valueItem = Number(JSON.parse(localStorage.getItem(item) || "0"));
            totalConsumption += isNaN(valueItem) ? 0 : valueItem;
        });

        totalConsumption += milkConsumption;
        localStorage.setItem(ConsumptionKeys.total, JSON.stringify(totalConsumption));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            {/* Componente Toaster para mostrar las notificaciones */}
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Con qué frecuencia consume productos derivados de la leche?" />

            <div className="space-y-2 mt-3">
                {[
                    "Nunca/Casi nunca",
                    "1 día a la semana",
                    "2 días a la semana",
                    "3 días a la semana",
                    "4 días a la semana",
                    "5 días a la semana",
                    "6 días a la semana",
                    "Toda la semana",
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
                                changeMilkConsumption(index);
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
                    navigate("/consumption7");
                }}
            />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
                    if (milkConsumption.current < 0) {
                        // Mostrar notificación de error con Sonner
                        toast.error("Seleccione una opción", {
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

                    storeMilkConsumption(milkConsumption.current);
                    // Navegar a la siguiente página
                    navigate("/waste1"); // Ajusta la ruta según tu aplicación
                }}
            />
           
             </div>
             </div>
        </div>
    );
};

export default PageConsumptionQuestion8;
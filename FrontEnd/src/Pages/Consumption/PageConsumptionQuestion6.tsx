import { useEffect, useRef, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import ConsumptionKeys from "../../Storage/ConsumptionKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageConsumptionQuestion6 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Colocar -1 indicando que no se ha seleccionado ningún valor
    const plasticConsumption = useRef<number>(-1);
    const cO2PlasticPerKg: number = 3.5;

    const handleCheckboxChange = (value: string) => {
        setSelectedOption((prevState) => (prevState === value ? "" : value));
    };

    const changePlasticConsumption = (indexAnswer: number) => {
        const kgPlasticPerAnswer: number[] = [0, 25, 50];
        plasticConsumption.current = cO2PlasticPerKg * kgPlasticPerAnswer[indexAnswer];
    };

    const storePlasticConsumption = (plasticConsumption: number) => {
        localStorage.setItem(ConsumptionKeys.questions.plastic, JSON.stringify(plasticConsumption));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            {/* Componente Toaster para mostrar las notificaciones */}
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Cómo considera que es su consumo de plásticos de un solo uso?" />
            <p>(Ejemplo: bolsas, botellas y envases de plástico, además de pajillas y cubiertos de plástico.)</p>

            <div className="space-y-2 mt-3">
                {[
                    "Evito totalmente utilizar plástico de un solo uso",
                    "Se intenta evitar, pero considero que puedo hacer más",
                    "Honestamente, no pienso en eso",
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
                                changePlasticConsumption(index);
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
                    navigate("/consumption5");
                }}
            />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
                    if (plasticConsumption.current < 0) {
                        // Mostrar notificación de error con Sonner
                        toast.error("Por favor seleccione una opción.", {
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

                    storePlasticConsumption(plasticConsumption.current);
                    navigate("/consumption7");
                }}
            />
             </div>
            </div>
        </div>
    );
};

export default PageConsumptionQuestion6;
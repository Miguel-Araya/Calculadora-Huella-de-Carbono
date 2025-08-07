import { useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import WasteKeys from "../../Storage/WasteKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const foodWasteOptions = [
    { label: "Evito totalmente los desperdicios de comida.", value: 0 },
    { label: "Se intenta evitar, pero considero que puedo hacer más.", value: 155.4 },
    { label: "Honestamente, no pienso en eso.", value: 310.8 }
];

const PageWasteFoodQuestion3 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    useEffect(() => {
        const savedData = localStorage.getItem(WasteKeys.questions.foodWaste);
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
            navigate("/login"); 
        }
        
        if (savedData !== null) {
            const parsedData = Number(savedData);
            if (!isNaN(parsedData)) setSelectedOption(parsedData);
        }
    }, []);

    const storeFoodWasteData = () => {
        if (selectedOption === null) {
            // Mostrar notificación de error con Sonner
            toast.error("Por favor seleccione una opción", {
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

        // Guardar el valor de la pregunta actual
        localStorage.setItem(WasteKeys.questions.foodWaste, selectedOption.toString());
        navigate("/waste4");
    };

    return (
<div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">            {/* Componente Toaster para mostrar las notificaciones */}
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Cómo considera que es su actitud con respecto al desperdicio de comida?" />
            <div className="space-y-2 mt-3">
                {foodWasteOptions.map((option, index) => (
                    <div key={index}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedOption === option.value
                            ? "bg-green-100 border-green-500" // Estilo cuando está seleccionado
                            : "bg-white border-gray-300" // Estilo por defecto
                    }`}>
                        <input
                         className="form-radio h-5 w-5 text-green-600 mr-4 accent-green-600"
                            type="radio"
                            id={`foodWaste-${index}`}
                            name="foodWaste"
                            checked={selectedOption === option.value}
                            onChange={() => setSelectedOption(option.value)}
                            aria-labelledby={`label-foodWaste-${index}`}
                        />
                        <label id={`label-foodWaste-${index}`} htmlFor={`foodWaste-${index}`}>
                            {option.label}
                        </label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/waste2")} />
            <ButtonQuestion text="Siguiente" onClick={storeFoodWasteData} />
         
            </div>
            </div>   
        </div>
    );
};

export default PageWasteFoodQuestion3;
import { useEffect, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import WasteKeys from "../../Storage/WasteKeys.json";
import GeneralKeys from "../../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const compostingOptions = [
    { label: "Sí, realizo compostaje", value: 0.35 }, // Reduce 65% de la huella de residuos
    { label: "No, no realizo compostaje", value: 1 }
];

const PageWasteCompostingQuestion4 = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
            navigate("/login"); 
        }
    }, [])

    const calculateTotalWaste = () => {
        const totalCO2OfWasteTypes = JSON.parse(localStorage.getItem(WasteKeys.questions.wasteTypes) || "{}").totalCO2;
        const totalCO2 =
            (totalCO2OfWasteTypes +
                (Number(localStorage.getItem(WasteKeys.questions.foodWaste)) || 0) *
                    Number(localStorage.getItem(GeneralKeys.householdMembers))) *
            Number(localStorage.getItem(WasteKeys.questions.composting));
        localStorage.setItem(WasteKeys.total, totalCO2.toString());
    };

    const storeCompostingData = () => {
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

        localStorage.setItem(WasteKeys.questions.composting, JSON.stringify(selectedOption));
        calculateTotalWaste();
        navigate("/totalConsumption");
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">    
            {/* Componente Toaster para mostrar las notificaciones */}
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Realiza algún tipo de compostaje?" />
            <div className="space-y-2 mt-3">
                {compostingOptions.map((option, index) => (
                    <div key={index}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedOption === option.value
                            ? "bg-green-100 border-green-500" // Estilo cuando está seleccionado
                            : "bg-white border-gray-300" // Estilo por defecto
                    }`}>
                        <input
                           className="form-radio h-5 w-5 text-green-600 mr-4 accent-green-600"
                            type="radio"
                            id={`composting-${index}`}
                            name="composting"
                            checked={selectedOption === option.value}
                            onChange={() => setSelectedOption(option.value)}
                            aria-label={`Opción: ${option.label}`}
                        />
                        <label htmlFor={`composting-${index}`}>{option.label}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/waste3")} />
            <ButtonQuestion text="Siguiente" onClick={storeCompostingData} />
           
            </div>
            </div> 
        </div>
    );
};

export default PageWasteCompostingQuestion4;
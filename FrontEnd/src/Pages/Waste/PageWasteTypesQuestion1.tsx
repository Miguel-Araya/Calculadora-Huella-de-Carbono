import { useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import WasteKeys from "../../Storage/WasteKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const wasteEmissionFactors: Record<string, number> = {
    "Plástico": 3.5,
    "Desechos orgánicos": 4.2,
    "Cartón": 1.474,
    "Papel": 3.3,
    "Vidrio": 0.6,
    "Aparatos eléctricos": 1840
};

const PageWasteTypes = () => {
    const [, navigate] = useLocation();
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

    // Cargar datos previos si existen
    useEffect(() => {
        const savedData = JSON.parse(localStorage.getItem(WasteKeys.questions.wasteTypes) || "{}");
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
            navigate("/login"); 
        }
        
        if (savedData.selectedWastes) {
            setSelectedOptions(savedData.selectedWastes);
        }
    }, []);

    const handleCheckboxChange = (value: string) => {
        setSelectedOptions((prevState) =>
            prevState.includes(value)
                ? prevState.filter(option => option !== value) // Desmarcar
                : [...prevState, value] // Marcar
        );
    };

    const calculateTotalCO2 = () => {
        return selectedOptions.reduce((total, option) => total + (wasteEmissionFactors[option] ?? 0), 0);
    };

    const storeWasteData = () => {
        const wasteData = JSON.parse(localStorage.getItem(WasteKeys.questions.wasteTypes) || "{}");
        // Guardamos los residuos seleccionados y la suma de CO₂ generada
        wasteData.selectedWastes = selectedOptions;
        wasteData.totalCO2 = calculateTotalCO2();
        localStorage.setItem(WasteKeys.questions.wasteTypes, JSON.stringify(wasteData));
        localStorage.setItem(WasteKeys.total, JSON.stringify(wasteData.totalCO2));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Cuáles son los tipos de residuos más comunes en su hogar?" />
            <div className="space-y-2 mt-3">
                {Object.keys(wasteEmissionFactors).map((option, index) => (
                    <div key={index}
                    className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedOptions.includes(option)
                            ? "bg-green-100 border-green-500" // Estilo cuando está seleccionado
                            : "bg-white border-gray-300" // Estilo por defecto
                    }`}>
                        <input
                           className="form-radio h-5 w-5 text-green-600 mr-4 accent-green-600"
                            type="checkbox"
                            id={option}
                            checked={selectedOptions.includes(option)}
                            onChange={() => handleCheckboxChange(option)}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/consumption8")} />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
                    if (selectedOptions.length === 0) {
                        // Mostrar notificación de error con Sonner
                        toast.error("Por favor seleccione al menos una opción", {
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

                    storeWasteData();
                    navigate("/waste2");
                }}
            />
              </div>
            </div>
        </div>
    );
};

export default PageWasteTypes;
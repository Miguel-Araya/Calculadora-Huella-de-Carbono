import { useEffect, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageElectricShowerUsage = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Inicializar el valor en localStorage si no existe
    if (!localStorage.getItem(EnergyKeys.questions.electricShower)) {
        localStorage.setItem(EnergyKeys.questions.electricShower, JSON.stringify(0));
    }

    const handleNext = () => {
        let updatedEmissions = 0;

        if (selectedOption === "Sí") {
            updatedEmissions = 0.1506;
            localStorage.setItem(EnergyKeys.questions.electricShower, JSON.stringify(updatedEmissions));
            navigate("/energyQuestion7");
        } else if (selectedOption === "No") {
            localStorage.setItem(EnergyKeys.questions.electricShower, JSON.stringify(updatedEmissions));
            navigate("/energyQuestion8");
        } else {
            // Mostrar notificación de error con Sonner
            toast.error("Por favor selecciona una opción", {
                style: {
                    background: "#FF4D4D", // Fondo rojo para errores
                    color: "#FFFFFF", // Texto blanco
                    border: "2px solid #FF1A1A", // Borde rojo oscuro
                    borderRadius: "8px", // Bordes redondeados
                    padding: "16px", // Espaciado interno
                },
                position: "top-center", // Posición de la notificación
                duration: 3000, // Duración en milisegundos
            });
        }
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿En su hogar se utiliza ducha eléctrica?" />
            <div className="space-y-2 mt-3">
                {["Sí", "No"].map((option, index) => (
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
                            onChange={() => setSelectedOption(option)}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/energyQuestion5")} />
            <ButtonQuestion text="Siguiente" onClick={handleNext} />
           
            </div>
        </div>
        </div>
    );
};

export default PageElectricShowerUsage;
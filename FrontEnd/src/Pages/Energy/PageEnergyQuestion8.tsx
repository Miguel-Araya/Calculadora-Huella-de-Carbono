import { useEffect, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageDryerUsage = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Inicializar el valor en localStorage si no existe
    if (!localStorage.getItem(EnergyKeys.questions.useClothesDryer)) {
        localStorage.setItem(EnergyKeys.questions.useClothesDryer, JSON.stringify(0));
    }
    const handlePrevious = () => {
        const respElectricShower = localStorage.getItem(EnergyKeys.questions.electricShower);
    
        // Verifica si el valor es nulo o no es un número válido
        if (!respElectricShower || isNaN(Number(respElectricShower))) {
            console.error("Valor inválido o no encontrado en localStorage");
            navigate("/energyQuestion6"); // O redirige a una ruta predeterminada
            return;
        }
    
        if (Number(respElectricShower) > 0) {
            navigate("/energyQuestion7");
        } else {
            navigate("/energyQuestion6");
        }
    };

    const handleNext = () => {
        let currentEmissions = 0;

        if (selectedOption === "Sí") {
            currentEmissions = 0.06845;
            localStorage.setItem(EnergyKeys.questions.useClothesDryer, JSON.stringify(currentEmissions));
            navigate("/energyQuestion9");
        } else if (selectedOption === "No") {
            localStorage.setItem(EnergyKeys.questions.useClothesDryer, JSON.stringify(currentEmissions));
            navigate("/energyQuestion10");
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
            <QuestionLabel labelText="¿En su hogar utilizan secadora de ropa eléctrica?" />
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
            <ButtonQuestion text="Anterior" onClick={handlePrevious} />
            <ButtonQuestion text="Siguiente" onClick={handleNext} />
         
            </div>
            </div>
        </div>
    );
};

export default PageDryerUsage;
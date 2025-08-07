import { useState, useRef, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageElectricShowerMinutes = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState("");
    const showerEmissions = useRef(-1);

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Inicializar el valor en localStorage si no existe
    if (!localStorage.getItem(EnergyKeys.questions.minuElectricShower)) {
        localStorage.setItem(EnergyKeys.questions.minuElectricShower, JSON.stringify(0));
    }

    const calculateShowerEmissions = (multiplier: number) => {
        const co2PerMinute = 0.3013;
        showerEmissions.current = co2PerMinute * multiplier;
    };

    const storeShowerEmissions = () => {
        if (showerEmissions.current < 0) {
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
            return;
        }
        localStorage.setItem(EnergyKeys.questions.minuElectricShower, JSON.stringify(showerEmissions.current));
        navigate("/energyQuestion8");
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Cuántos minutos al día se utiliza la ducha eléctrica?" />
            <div className="space-y-2 mt-3">
                {["5 minutos", "10 minutos", "15 minutos", "Más de 20 minutos"].map((option, index) => {
                    const multiplier = index === 3 ? 4 : (index + 1);
                    return (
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
                                    setSelectedOption(option);
                                    calculateShowerEmissions(multiplier);
                                }}
                            />
                            <label htmlFor={option}>{option}</label>
                        </div>
                    );
                })}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/energyQuestion6")} />
            <ButtonQuestion text="Siguiente" onClick={storeShowerEmissions} />
          
            </div>
        </div>
        </div>
    );
};

export default PageElectricShowerMinutes;
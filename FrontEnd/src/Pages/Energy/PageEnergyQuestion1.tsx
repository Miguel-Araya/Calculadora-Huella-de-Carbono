import { useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner";

const PageQuestionOneGeneral = () => {
    const [, navigate] = useLocation();
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const co2Values = {
        "Cocina de leña": 1.83,
        "Cocina de gas": 13.5,
        "Cocina eléctrica": 0.22,
    };
    const optionsList = ["Cocina de leña", "Cocina de gas", "Cocina eléctrica"];

    const saveTotalCO2 = () => {
        const totalCO2 = selectedOptions.reduce((sum, option) => sum + (co2Values[option as keyof typeof co2Values] || 0), 0);
        localStorage.setItem(EnergyKeys.questions.electricity, JSON.stringify(totalCO2));
    };

    useEffect(() => {
        // Función para limpiar el localStorage excepto las claves especificadas
        const clearLocalStorageExcept = (keysToKeep: string[]) => {
            Object.keys(localStorage).forEach((key) => {
                if (!keysToKeep.includes(key)) {
                    localStorage.removeItem(key);
                }
            });
        };
    
        // Limpiar el localStorage excepto las claves permitidas
        clearLocalStorageExcept([
            "token",
            "householdMembers",
            EnergyKeys.questions.opcionsPrevious,
            EnergyKeys.questions.opcions,
            EnergyKeys.questions.electricity,
        ]);
    
        // Verificar si hay un token, si no, redirigir a login
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }
    
        // Cargar opciones seleccionadas previas si existen
        const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
        if (savedOptions) {
            setSelectedOptions(JSON.parse(savedOptions));
        }
    
        // Inicializar `selectedOptionsPrevious` si no existe
        if (!localStorage.getItem(EnergyKeys.questions.opcionsPrevious)) {
            localStorage.setItem(EnergyKeys.questions.opcionsPrevious, JSON.stringify([]));
        }
    }, []);

    useEffect(() => {
        const orderedOptions = ["Cocina de leña", "Cocina de gas", "Cocina eléctrica"];
        const sortedSelectedOptions = orderedOptions.filter(option => selectedOptions.includes(option));
        localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(sortedSelectedOptions));
        saveTotalCO2();
    }, [selectedOptions]);

    const handleCheckboxChange = (value: string) => {
        setSelectedOptions(prevState =>
            prevState.includes(value)
                ? prevState.filter(option => option !== value)
                : [...prevState, value]
        );
    };

    const handleNext = () => {
        if (selectedOptions.length === 0) {
            // Mostrar notificación de error con sonner
            toast.error("Por favor selecciona al menos una opción", {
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
        const orderedOptions = ["Cocina de leña", "Cocina de gas", "Cocina eléctrica"];
        const nextPageOption = orderedOptions.find(option => selectedOptions.includes(option));
        if (!nextPageOption) {
            console.error("No se encontró una opción válida");
            return;
        }
        let route = "";
        switch (nextPageOption) {
            case "Cocina de leña":
                route = "/energyQuestion2";
                break;
            case "Cocina de gas":
                route = "/energyQuestion3";
                break;
            case "Cocina eléctrica":
                route = "/energyQuestion5";
                break;
            default:
                console.error("Opción no válida");
                return;
        }
        navigate(route);
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Con qué fuente de energía prepara los alimentos en el hogar?" />
            <p>(Nota: Puede seleccionar más de una opción)</p> 
            <div className="space-y-2 mt-3">
                {optionsList.map((option, index) => (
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
    <ButtonQuestion text="Anterior" onClick={() => navigate("/generalquestion")} />
    <ButtonQuestion text="Siguiente" onClick={handleNext} />
</div>
           
        </div>
        </div>
    );
};

export default PageQuestionOneGeneral;
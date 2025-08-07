import { useRef, useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageGasCylinderConsumptionPerYear = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");
    const co2Emissions = useRef<number>(-1);
    const [remainingOptions, setRemainingOptions] = useState<string[]>([]);

    // Solo cargar las opciones al montar el componente, sin modificarlas
    useEffect(() => {
        const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
        if (savedOptions) {
            const parsedOptions = JSON.parse(savedOptions);
            setRemainingOptions(parsedOptions);
        }
        remainingOptions
    }, []);
    const totalCalculations = () =>{
        let totalEnergyConsumption = 0;
    
        Object.entries(EnergyKeys.questions).forEach(([key, value]) => {
            if (key !== "energySavingPractices") {
                const storedValue = Number(JSON.parse(localStorage.getItem(value) || "0"));
                totalEnergyConsumption += isNaN(storedValue) ? 0 : storedValue;
            }
        });
    
        localStorage.setItem(EnergyKeys.total, JSON.stringify(totalEnergyConsumption));
    }

    const storedCO2Emissions = localStorage.getItem(EnergyKeys.questions.gas);
    let previousCO2Emissions: number = -1;
    if (storedCO2Emissions) {
        const parsedValue = parseInt(storedCO2Emissions, 10);
        if (!isNaN(parsedValue)) {
            previousCO2Emissions = parsedValue;
        }
    }

    const cylinderMultipliers: { [key: string]: number } = {
        "De 1 a 2 cilindros": 2,
        "De 3 a 4 cilindros": 4,
        "De 5 a 6 cilindros": 6,
        "Más de 7 cilindros": 7,
    };

    const calculateCO2Emissions = (option: string) => {
        const multiplier = cylinderMultipliers[option];
        if (previousCO2Emissions > 0 && multiplier) {
            co2Emissions.current = previousCO2Emissions * multiplier;
        } else {
            co2Emissions.current = -1;
        }
    };

    const storeCO2Emissions = (co2Emissions: number) => {
        localStorage.setItem(EnergyKeys.questions.gas, JSON.stringify(co2Emissions));
    };

    const handleNext = () => {
        if (co2Emissions.current < 0) {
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
        // Guardar las emisiones de CO2
        storeCO2Emissions(co2Emissions.current);
        // Obtener y actualizar las opciones previas
        const previousOptions = localStorage.getItem(EnergyKeys.questions.opcionsPrevious);
        let parsedPreviousOptions = previousOptions ? JSON.parse(previousOptions) : [];
        // Agregar "Cocina de gas" a opcionsPrevious si no está presente
        if (!parsedPreviousOptions.includes("Cocina de gas")) {
            parsedPreviousOptions.push("Cocina de gas");
            localStorage.setItem(
                EnergyKeys.questions.opcionsPrevious,
                JSON.stringify(parsedPreviousOptions)
            );
        }
        // Obtener y actualizar las opciones restantes
        const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
        if (savedOptions) {
            let parsedOptions = JSON.parse(savedOptions);
            // Eliminar "Cocina de gas" de las opciones restantes
            parsedOptions = parsedOptions.filter((option: string) => option !== "Cocina de gas");
            localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(parsedOptions));

            // Determinar la siguiente página
            const nextPageOption = parsedOptions[0];

            if (parsedOptions.length === 0) {
                totalCalculations();
                navigate("/consumption1");
                return;
            }
            
            // Navegar a la siguiente página
            let route = "";
            switch (nextPageOption) {
                case "Cocina eléctrica":
                    route = "/energyQuestion5";
                    break;
                case "Cocina de leña":
                    route = "/energyQuestion2";
                    break;
                default:
                    console.error("Opción no válida");
                    return;
            }
            navigate(route);
        }
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Aproximadamente cuántos cilindros de gas compra al año?" />
            <div className="space-y-2 mt-3">
                {Object.keys(cylinderMultipliers).map((option, index) => (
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
                                calculateCO2Emissions(option);
                            }}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
         
              <div className="flex justify-between mt-6">
    <ButtonQuestion text="Anterior" onClick={() => navigate("/energyQuestion3")} />
    <ButtonQuestion text="Siguiente" onClick={handleNext} />
</div>
        </div>
        </div>
    );
};

export default PageGasCylinderConsumptionPerYear;
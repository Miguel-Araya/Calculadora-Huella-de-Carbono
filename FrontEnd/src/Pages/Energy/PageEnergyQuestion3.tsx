import { useRef, useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageGasCylinderConsumption = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");
    const co2Emissions = useRef<number>(-1);
    const [remainingOptions, setRemainingOptions] = useState<string[]>([]);

    useEffect(() => {
        const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
        if (savedOptions) {
            setRemainingOptions(JSON.parse(savedOptions));
        }
        remainingOptions
    }, []);

    const co2Per10Kg: number = 27;
    const co2Per20Kg: number = 55;
    const co2Per30Kg: number = 83;
    const co2Per45Kg: number = 125;

    const handleCheckboxChange = (value: string) => {
        setSelectedOption(prevState => (prevState === value ? "" : value));
    };

    const calculateCO2Emissions = (option: string) => {
        switch (option) {
            case "De 10 kilos":
                co2Emissions.current = co2Per10Kg;
                break;
            case "De 20 kilos":
                co2Emissions.current = co2Per20Kg;
                break;
            case "De 30 kilos":
                co2Emissions.current = co2Per30Kg;
                break;
            case "De 45 kilos":
                co2Emissions.current = co2Per45Kg;
                break;
            default:
                co2Emissions.current = -1;
        }
    };

    const storeCO2Emissions = (co2Emissions: number) => {
        localStorage.setItem(EnergyKeys.questions.gas, JSON.stringify(co2Emissions));
    };

    const handlePrevious = () => {
        try {
            // Obtener los valores actuales del localStorage
            const selectedOptionsStr = localStorage.getItem(EnergyKeys.questions.opcions);
            const previousOptionsStr = localStorage.getItem(EnergyKeys.questions.opcionsPrevious);

            // Si previousOptionsStr no existe o está vacío
            if (!previousOptionsStr || JSON.parse(previousOptionsStr).length === 0) {
                // Redirigir a la página 1
                //localStorage.clear(); // Limpiamos los datos.
                navigate("/energyQuestion1");
                return;
            }

            if (selectedOptionsStr && previousOptionsStr) {
                // Convertir las strings a arrays
                const selectedOptions = JSON.parse(selectedOptionsStr);
                const previousOptions = JSON.parse(previousOptionsStr);

                if (previousOptions.length > 0) {
                    // Obtener la última opción del array previousOptions
                    const lastOption = previousOptions[previousOptions.length - 1];

                    // Crear un nuevo array para selectedOptions con la última opción añadida
                    const newSelectedOptions = [...selectedOptions, lastOption];

                    // Crear un nuevo array para previousOptions sin la última opción
                    const newPreviousOptions = previousOptions.slice(0, -1);

                    // Guardar los nuevos arrays en localStorage
                    localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(newSelectedOptions));
                    localStorage.setItem(EnergyKeys.questions.opcionsPrevious, JSON.stringify(newPreviousOptions));
                }
            }

            navigate("/energyQuestion2");
        } catch (error) {
            console.error("Error al manejar las opciones:", error);
            navigate("/energyQuestion2");
        }
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿De qué tamaño es el cilindro de gas de su hogar?" />
            <div className="space-y-2 mt-3">
                {["De 10 kilos", "De 20 kilos", "De 30 kilos", "De 45 kilos"].map((option, index) => (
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
                                calculateCO2Emissions(option);
                            }}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>
            <div className="flex justify-between mt-6">
            <ButtonQuestion
                text="Anterior"
                onClick={handlePrevious}
            />
            <ButtonQuestion
                text="Siguiente"
                onClick={() => {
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
                    storeCO2Emissions(co2Emissions.current);
                    navigate("/energyQuestion4");
                }}
            />
            
            </div>
        </div>
        </div>
    );
};

export default PageGasCylinderConsumption;
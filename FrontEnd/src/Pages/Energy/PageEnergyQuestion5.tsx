import { useEffect, useRef, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import GeneralKey from "../../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageElectricStoveConsumption = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");
    const electricStoveEmissions = useRef<number>(-1);
    
    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          navigate("/login"); 
        }
    }, [])

    // Datos fijos
    const kWhPerDayPerPerson: number = 0.479;
    const co2PerKWh: number = 0.46;
    const daysPerYear: number = 365;

    const storedPersons = localStorage.getItem(GeneralKey.householdMembers);
    const quantityPersonHome: number = storedPersons ? parseInt(storedPersons, 10) : 4;

    if (isNaN(quantityPersonHome) || quantityPersonHome <= 0) {
        console.warn("Número de personas inválido. Usando valor predeterminado: 4.");
    }

    const calculateElectricStoveEmissions = (daysPerWeekRange: string) => {
        const dailyConsumption = quantityPersonHome * kWhPerDayPerPerson;
        const dailyCO2Emissions = dailyConsumption * co2PerKWh;
        let multiplier: number;

        switch (daysPerWeekRange) {
            case "De 1 a 2 días":
                multiplier = 2;
                break;
            case "De 3 a 4 días":
                multiplier = 4;
                break;
            case "De 5 a 7 días":
                multiplier = 7;
                break;
            default:
                multiplier = 0;
        }

        const yearlyCO2Emissions = dailyCO2Emissions * multiplier * daysPerYear;
        electricStoveEmissions.current = yearlyCO2Emissions;
    };

    const storeElectricStoveEmissions = (electricStoveEmissions: number) => {
        if (electricStoveEmissions >= 0) {
            localStorage.setItem(EnergyKeys.questions.useKitchenElectricity, JSON.stringify(electricStoveEmissions));
        } else {
            console.warn("No se puede almacenar un valor de emisiones inválido.");
        }
    };

    const handlePrevious = () => {
        try {
            // Obtener las opciones actuales y previas
            const selectedOptionsStr = localStorage.getItem(EnergyKeys.questions.opcions);
            const previousOptionsStr = localStorage.getItem(EnergyKeys.questions.opcionsPrevious);

            // Verificar si previousOptionsStr está vacío o nulo
            if (!previousOptionsStr || previousOptionsStr === '[]') {
                // Si previousOptionsStr está vacío, navegar a la página 1
                navigate("/energyQuestion1");
                return;
            }

            if (selectedOptionsStr && previousOptionsStr) {
                // Convertir las cadenas JSON a arrays
                const selectedOptions: string[] = JSON.parse(selectedOptionsStr);
                const previousOptions: string[] = JSON.parse(previousOptionsStr);

                if (previousOptions.length > 0) {
                    // Obtener el último elemento del array de opciones previas
                    const lastOption = previousOptions[previousOptions.length - 1];

                    // Actualizar selectedOptions
                    selectedOptions.push(lastOption);

                    // Actualizar previousOptions removiendo el último elemento
                    previousOptions.pop();

                    // Guardar los arrays actualizados en localStorage
                    localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(selectedOptions));
                    localStorage.setItem(EnergyKeys.questions.opcionsPrevious, JSON.stringify(previousOptions));

                    // Obtener el último elemento del array de opciones seleccionadas actual
                    const lastSelectedOption = selectedOptions[selectedOptions.length - 1];
                    console.log("lastSelectedOption", lastSelectedOption);

                    if (lastSelectedOption === "Cocina de leña") {
                        navigate("/energyQuestion2");
                    } else {
                        navigate("/energyQuestion4");
                    }
                }
            } else {
                // Si alguno de los valores no existe, navegar a la página 1
                navigate("/energyQuestion1");
            }
        } catch (error) {
            console.error("Error al manejar las opciones previas:", error);
            // En caso de error, navegar a la página 1 por seguridad
            navigate("/energyQuestion1");
        }
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Cuántos días a la semana utiliza la cocina eléctrica?" />
            <div className="space-y-2 mt-3">
                {["De 1 a 2 días", "De 3 a 4 días", "De 5 a 7 días"].map((option, index) => (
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
                                calculateElectricStoveEmissions(option);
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
                    if (electricStoveEmissions.current < 0) {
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
                    storeElectricStoveEmissions(electricStoveEmissions.current);
                    navigate("/energyQuestion6");
                }}
            />
          </div>
            </div>
        </div>
    );
};

export default PageElectricStoveConsumption;
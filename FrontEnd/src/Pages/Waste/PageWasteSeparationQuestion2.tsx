import { useEffect, useState } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import WasteKeys from "../../Storage/WasteKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageWasteSeparation = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState<string>("");

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
            navigate("/login"); 
        }
    }, [])

    const storeSeparationData = () => {
        if (!selectedOption) {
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

        localStorage.setItem(WasteKeys.questions.separation, JSON.stringify(selectedOption));
        navigate("/waste3");
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1}/>
            <QuestionLabel labelText="¿Realizan la correcta separación de residuos?" />

            <div className="space-y-2 mt-3">
                {["Sí", "No", "Algunas veces"].map((option, index) => (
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
                            name="separation"
                            checked={selectedOption === option}
                            onChange={() => setSelectedOption(option)}
                            aria-label={`Opción ${option}`}
                        />
                        <label htmlFor={option}>{option}</label>
                    </div>
                ))}
            </div>

            <div className="flex justify-between mt-6">
            <ButtonQuestion text="Anterior" onClick={() => navigate("/waste1")} />
            <ButtonQuestion text="Siguiente" onClick={storeSeparationData} />
            </div>
            </div>
        </div>
    );
};

export default PageWasteSeparation;
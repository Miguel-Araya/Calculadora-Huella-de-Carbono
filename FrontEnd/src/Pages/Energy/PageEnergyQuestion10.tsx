import { useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageEnergySavingPractices = () => {
    const [, navigate] = useLocation();
    const [selectedOption, setSelectedOption] = useState("");
    const [remainingOptions, setRemainingOptions] = useState([]);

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

    const changeOptions = () =>{
        try {
            const previousOptions = localStorage.getItem(EnergyKeys.questions.opcionsPrevious);
            const parsedPreviousOptions = previousOptions ? JSON.parse(previousOptions) : [];
        // Agregar "Cocina eléctrica" a opcionsPrevious si no está presente
        if (!parsedPreviousOptions.includes("Cocina eléctrica")) {
            parsedPreviousOptions.push("Cocina eléctrica");
            localStorage.setItem(
                EnergyKeys.questions.opcionsPrevious,
                JSON.stringify(parsedPreviousOptions)
            );
        }
        // Obtener y actualizar las opciones restantes
        const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
        if (savedOptions) {
            let parsedOptions = JSON.parse(savedOptions);
            // Eliminar "Cocina eléctrica" de las opciones restantes
            parsedOptions = parsedOptions.filter((option: string) => option !== "Cocina eléctrica");
            localStorage.setItem(EnergyKeys.questions.opcions, JSON.stringify(parsedOptions));
        }
            
        } catch (error) {
            navigate("/generalQuestion");
        }
    }
    const handleNext = () => {
        if (!selectedOption) {
            toast.error("Por favor selecciona una opción", {
                style: {
                    background: "#FF4D4D",
                    color: "#FFFFFF",
                    border: "2px solid #FF1A1A",
                    borderRadius: "8px",
                    padding: "16px",
                },
                position: "top-center",
                duration: 3000,
            });
            return;
        }
    
        const isEnergySavingPractices = selectedOption === "Sí";
        localStorage.setItem(
            EnergyKeys.questions.energySavingPractices,
            JSON.stringify(isEnergySavingPractices)
        );
    
        let totalEnergyConsumption = 0;
    
        Object.entries(EnergyKeys.questions).forEach(([key, value]) => {
            if (key !== "energySavingPractices") {
                const storedValue = Number(JSON.parse(localStorage.getItem(value) || "0"));
                totalEnergyConsumption += isNaN(storedValue) ? 0 : storedValue;
            }
        });
    
        localStorage.setItem(EnergyKeys.total, JSON.stringify(totalEnergyConsumption));
        changeOptions();
        navigate("/consumption1");
    };
    const handlePrevious = () => {
        const useClothesDryer = localStorage.getItem(EnergyKeys.questions.useClothesDryer);
        if(useClothesDryer === '0'){
            navigate("/energyQuestion8");
        }else{
            navigate("/energyQuestion9");
        }
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <Toaster visibleToasts={1} />
            <QuestionLabel labelText="¿En su hogar se realizan alguna/algunas prácticas para reducir el consumo de electricidad?" />
            <p>(Nota: Por ejemplo, comprando productos de ahorro energético, apagar las luces que no se están utilizando, etc.)</p>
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

export default PageEnergySavingPractices;
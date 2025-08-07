import { useRef, useEffect, useState } from "react";
import ButtonQuestion from "../Components/ButtonQuestion";
import QuestionLabel from "../Components/LabelQuestion";
import { useLocation } from "wouter";
import GeneralKeys from "../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageQuestionOneGeneral = () => {
    const [, navigate] = useLocation();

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
            "token"
        ]);

        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
            navigate("/login");
        }
    }, []);

    const [selectedOption, setSelectedOption] = useState<string>("");
    const householdMembers = useRef<number>(-1);

    const handleSelection = (option: string, index: number) => {
        setSelectedOption(option);
        householdMembers.current = index + 1;
    };

    const storeHouseholdMembers = (householdMembers: number) => {
        localStorage.setItem(GeneralKeys.householdMembers, JSON.stringify(householdMembers));
    };

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <Toaster visibleToasts={1} />
                <QuestionLabel labelText="¿Cuántas personas viven en su casa?" />
                <div>
                    <div className="space-y-2 mt-3">
                        {["1 persona", "2 personas", "3 personas", "4 personas", "5 personas o más"].map((option, index) => (
                            <div
                                key={index}
                                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                                    selectedOption === option ? "bg-green-100 border-green-500" : "bg-white border-gray-300"
                                }`}
                                onClick={() => handleSelection(option, index)}
                            >
                                <input
                                    className="form-radio h-5 w-5 text-green-600 mr-4 accent-green-600"
                                    type="radio"
                                    id={option}
                                    checked={selectedOption === option}
                                    onChange={() => handleSelection(option, index)}
                                />
                                <label htmlFor={option}>{option}</label>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end mt-6">
                        <ButtonQuestion
                            text="Siguiente"
                            onClick={() => {
                                if (householdMembers.current < 0) {
                                    toast.error("Por favor selecciona una opción", {
                                        position: "top-center",
                                        duration: 3000,
                                        style: {
                                            background: "#FF4D4D",
                                            color: "#FFFFFF",
                                            borderRadius: "8px",
                                            padding: "16px",
                                            boxShadow: "0 4px 6px rgba(255, 77, 77, 0.2)",
                                        },
                                    });
                                    return;
                                }

                                storeHouseholdMembers(householdMembers.current);
                                navigate("/energyQuestion1");
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageQuestionOneGeneral;

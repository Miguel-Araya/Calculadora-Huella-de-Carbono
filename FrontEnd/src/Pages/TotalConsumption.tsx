import { useState, useEffect } from "react";
import ButtonQuestion from "../Components/ButtonQuestion";
import { Toaster, toast } from "sonner"; 
import EnergyKeys from "../Storage/EnergyKeys.json";
import ConsumptionKeys from "../Storage/ConsumptionKeys.json";
import WasteKeys from "../Storage/WasteKeys.json";
import axios from "axios";
import StatusBar from "../Components/StatusBar";
import StatusPrincipal from "../Components/StatusPrincipal";
import { useLocation } from "wouter";
import AppSettings from "../Configuration/AppSettings"

const TotalConsumption = () => {
    const [totalEnergy, setTotalEnergy] = useState(0);
    const [totalConsumption, setTotalConsumption] = useState(0);
    const [totalWaste, setTotalWaste] = useState(0);
    const [finalTotal, setFinalTotal] = useState<number | null>(null);
    const [, setLocation] = useLocation();

    useEffect(() => {
        const token = localStorage.getItem("token"); // O sessionStorage
        if (!token) {
          setLocation("/login"); 
        }
    }, [])
    
    const getStoredValue = (key: string): number => {
        const value = localStorage.getItem(key);
        const numericValue = value !== null ? Number(JSON.parse(value)) || 0 : 0;
        
        return Math.trunc(numericValue * 100) / 100;
    };

    const getTruncNum = (num: number): number => {

        return Math.trunc(num * 100) / 100;

    }
    const fetchTotals = () => {
        const energy = getStoredValue(EnergyKeys.total);
        const consumption = getStoredValue(ConsumptionKeys.total);
        const waste = getStoredValue(WasteKeys.total);

        setTotalEnergy(energy);
        setTotalConsumption(consumption);
        setTotalWaste(waste);
        setFinalTotal(getTruncNum(energy + consumption + waste));
    };

    const sendResult = async () => {
        const results = {
            idResultado: 0,
            resultadoEnergia: totalEnergy,
            resultadoConsumo: totalConsumption,
            resultadoResiduos: totalWaste,
            resultadoFinal: finalTotal,
            fechaResultado: new Date().toISOString(),
            token: localStorage.getItem("token"),
        };

        try {
            const response = await axios.post(
                `${AppSettings.sendResults}`,
                results,
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            console.log("Respuesta del servidor:", response.data);

            if (response.status === 200 || response.status === 201) {
                toast.success("Datos enviados correctamente", {
                    position: "top-center",
                    duration: 3000,
                    style: {
                        background: "#4CAF50",
                        color: "#FFFFFF",
                        borderRadius: "8px",
                        padding: "16px",
                        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
                    },
                    
                });
                setTimeout(() => {
                    setLocation("/tips");
                }, 2000);
                return true;
            }
        } catch (error) {
            console.error("Error al enviar datos:", error);
            toast.error("Error al enviar datos. Inténtalo de nuevo.", {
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
        }
    };

    useEffect(() => {
        fetchTotals();
    }, []);

    return (
        <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
            <div className="flex flex-col items-center">

            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <Toaster visibleToasts={1} />
                <h1 className="text-xl font-bold text-center">Cálculo de Consumo</h1>
                <div className="flex flex-col items-center m-4 p-4 bg-white shadow-lg rounded-lg max-w-md mx-auto">
                    {/* Título */}
                    <p className="text-lg font-semibold text-gray-800 mb-2">Impacto (kgCO₂)</p>

                    {/* Leyenda de colores */}
                    <div className="flex justify-between items-center w-full max-w-xs mb-4">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                            <span className="text-xs text-gray-700 mt-1">Bajo</span>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                            <span className="text-xs text-gray-700 mt-1">Promedio</span>
                        </div>
                        <div className="flex flex-col items-center text-center">
                            <div className="w-6 h-6 bg-red-500 rounded-full"></div>
                            <span className="text-xs text-gray-700 mt-1">Alto</span>
                        </div>
                    </div>
                </div>
                
                <StatusBar value={totalEnergy} text={`Total Energía: ${totalEnergy}kg CO₂`} />

                <StatusBar value={totalConsumption} text={`Total Consumo: ${totalConsumption} kg CO₂`} />

                <StatusBar value={totalWaste} text={`Total Residuos: ${totalWaste}kg CO₂`} />

                {finalTotal !== null && (
                <StatusPrincipal value={finalTotal} text={`Resultado: ${finalTotal}kg CO₂`} />
                )}
                
                <div className="flex justify-center mt-6">
                    <ButtonQuestion text="Enviar Datos" onClick={sendResult} />
                </div>

            </div>
        </div>
    );
};

export default TotalConsumption;

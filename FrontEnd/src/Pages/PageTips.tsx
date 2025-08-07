import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState, useEffect } from "react";
import {useLocation} from "wouter"
import EnergyKeys from "../Storage/EnergyKeys.json";
import ConsumptionKeys from "../Storage/ConsumptionKeys.json";
import WasteKeys from "../Storage/WasteKeys.json";
import GeneralKeys from "../Storage/GeneralKeys.json";
import AppSettings from "../Configuration/AppSettings"

const API_KEYS = [
  AppSettings.apiKey1,
];

const PageTips = () => {

  const [response, setResponse] = useState("");
  const [totalEnergy, setTotalEnergy] = useState(0);
  const [totalConsumption, setTotalConsumption] = useState(0);
  const [totalWaste, setTotalWaste] = useState(0);
  const [apiIndex, setApiIndex] = useState(0); // Índice de la API Key actual

  const [finalTotal, setFinalTotal] = useState(0);
  const[, navigate] = useLocation();

  useEffect(()=>{

    const token = localStorage.getItem("token"); // O sessionStorage
    if (!token) {
      navigate("/login"); 
    }
  },[]);

  const getStoredValueFlexible = (key: string): any => {
    const value = localStorage.getItem(key);
    if (value === null) return null; // Si no hay valor, devolver null
  
    try {
      const parsedValue = JSON.parse(value);
      if (typeof parsedValue === "number") {
        return Math.trunc(parsedValue * 100) / 100; // Mantener decimales en números
      }
      return parsedValue; // Retornar como string o array si aplica
    } catch (error) {
      return value; // Si falla JSON.parse, devolver el valor como string
    }
  };

  const fetchTotals = () => {
    setTotalEnergy(getStoredValueFlexible(EnergyKeys.total) || 0);
    setTotalConsumption(getStoredValueFlexible(ConsumptionKeys.total) || 0);
    setTotalWaste(getStoredValueFlexible(WasteKeys.total) || 0);
    setFinalTotal(totalEnergy + totalConsumption + totalWaste);
  };

  useEffect(() => {
    fetchTotals();
    generateRecommendations(apiIndex)
  }, []);

  const generateRecommendations = async (attempt = 0) => {
  if (attempt >= API_KEYS.length) {
    setResponse("Error: Prueba más tarde.");
    return;
  }

  const apiKey = API_KEYS[attempt];
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const selectedEnergySources = getStoredValueFlexible(EnergyKeys.questions.opcionsPrevious);
  const wasteData = getStoredValueFlexible(WasteKeys.questions.wasteTypes);
  const selectedWasteTypes = wasteData?.selectedWastes || []; 
  const usesElectricity = selectedEnergySources.includes("Cocina eléctrica");

  const prompt = `Dame exactamente 10 consejos directos y concisos para reducir mi huella de carbono con base en estos datos:
    - Cantidad de personas en el hogar: ${getStoredValueFlexible(GeneralKeys.householdMembers) || "No especificado"}

    - Fuente(s) de energía para cocinar: ${selectedEnergySources.length > 0 ? selectedEnergySources.join(", ") : "No especificado"}
    ${usesElectricity ? `- Uso de ducha eléctrica: ${getStoredValueFlexible(EnergyKeys.questions.electricShower) > 0 ? "Sí" : "No"}` : ""}
    ${usesElectricity ? `- Se realizan prácticas para reducir el consumo de electricidad: ${getStoredValueFlexible(EnergyKeys.questions.energySavingPractices) > 0 ? "Sí" : "No"}` : ""}

    - Consumo de carne de res: ${getStoredValueFlexible(ConsumptionKeys.questions.beef) > 0 ? "Sí" : "No"}
    - Consumo de carne de cerdo: ${getStoredValueFlexible(ConsumptionKeys.questions.pork) > 0 ? "Sí" : "No"}
    - Platillos vegetarianos en la dieta: ${getStoredValueFlexible(ConsumptionKeys.questions.vegetarian) > 0 ? "Sí" : "No"}
    - Uso de plásticos de un solo uso: ${getStoredValueFlexible(ConsumptionKeys.questions.plastic) > 0 ? "Sí" : "No"}
    - Consumo de aceite de palma: ${getStoredValueFlexible(ConsumptionKeys.questions.palmOil) > 0 ? "Sí" : "No"}

    - Tipos de residuos generados: ${selectedWasteTypes.length > 0 ? selectedWasteTypes.join(", ") : "No especificado"}
    - Separación de residuos: ${getStoredValueFlexible(WasteKeys.questions.separation)}
    - Se desperdicia comida: ${getStoredValueFlexible(WasteKeys.questions.foodWaste) > 0 ? "Sí" : "No"}
    - Realiza compostaje: ${getStoredValueFlexible(WasteKeys.questions.composting) > 0.9 ? "No" : "Sí"}

    - Consumo de energía: ${totalEnergy} kg de CO₂ eq
    - Consumo de carne y productos de origen animal: ${totalConsumption} kg de CO₂ eq
    - Producción de residuos: ${totalWaste} kg de CO₂ eq
    - Huella de carbono total: ${finalTotal} kg de CO₂ eq

   Cada consejo debe ser una acción concreta, sin explicaciones largas. Devuélvelos en una lista numerada y sin texto adicional. Puedes separarlos con puntos y comas si lo prefieres.`;

  try {
    //console.log(prompt);
    const result = await model.generateContent(prompt);
    setResponse(result.response.text());
    setApiIndex(attempt); // Guarda el índice de la API Key usada exitosamente
  } catch (error) {
    console.warn(`Error con API Key ${attempt + 1}, intentando con la siguiente...`);
    generateRecommendations(attempt + 1);
  }
};

  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl">
        <h3 className="text-xl font-bold mb-4 text-center">
          Consejos para reducir tu huella de carbono
        </h3>

        {/* <button
          onClick={() => generateRecommendations(apiIndex)}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-all"
        >
          Generar Recomendaciones
        </button> */}

        {response && (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-100 p-4 rounded-lg shadow-md mt-4">
            {response.split("; ").map((item, index) => (
              <li
                key={index}
                className="flex items-start p-3 bg-white border rounded-lg shadow-sm transition-all"
              >
                {item.trim()}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PageTips;

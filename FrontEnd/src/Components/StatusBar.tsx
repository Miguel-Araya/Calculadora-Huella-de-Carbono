import React from "react";
import GeneralKeys from "../Storage/GeneralKeys.json";

interface StatusBarProps {
    text: string; // Un texto que describa el nivel de riesgo
    value: number; // Un número de 0 a 100, por ejemplo
}

const getAverageKgCO2 = ():number => {

  //promedio per capita
  const averageKgCO2 = 4470;
  const householMembers = Number(JSON.parse(localStorage.getItem(GeneralKeys.householdMembers) || "1"));

  //ciertas preguntas pueden afectar y elevar los kgC02 producidos, entonces se multiplica por la cantidad de miembros de la familia
  return averageKgCO2 * householMembers;

}

const getMinKgCO2 = ():number => {

  const minKgCO2 = 1600;
  const householMembers = Number(JSON.parse(localStorage.getItem(GeneralKeys.householdMembers) || "1"));
  
  //ciertas preguntas pueden afectar y elevar los kgC02 producidos, entonces se multiplica por la cantidad de miembros de la familia
  return minKgCO2 * householMembers;

}

  const getColor = (level:string):string => {
    switch (level) {
      case "bajo":
        return "bg-green-500";
      case "medio":
        return "bg-yellow-500";
      case "alto":
        return "bg-red-500";
      default:
        return "bg-gray-300";
    }
  };

const averageKgCO2:number =  getAverageKgCO2(); // Función que obtiene el promedio de emisiones de CO2
const minKgCO2:number =  getMinKgCO2(); // Función que obtiene el mínimo de emisiones de CO2


const StatusBar: React.FC<StatusBarProps> = ({ value, text }) => {

  const getLevel = ():string => {
    if (value <= minKgCO2) return "bajo";
    if (value <= averageKgCO2) return "medio";
    return "alto";
  };

  const level:string = getLevel();

  return (
    <div className="w-full max-w-md p-2">
      <div className={`p-3 rounded-lg shadow-lg text-gray-800 font-semibold ${getColor(level)}`}>
        <p className="text-center">{text}</p>
      </div>
    </div>
  );
};

export default StatusBar;
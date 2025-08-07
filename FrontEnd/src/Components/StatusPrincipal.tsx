import React from "react";
import GeneralKeys from "../Storage/GeneralKeys.json";

interface StatusPrincipalProps {
  text: string; 
  value: number; 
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

// Función para obtener el color según el nivel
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

const StatusPrincipal: React.FC<StatusPrincipalProps> = ({
  text,
  value,
}) => {

  // Función para determinar el nivel según el valor
  const getLevel = ():string  => {
    if (value <= minKgCO2) return "bajo";
    if (value <= averageKgCO2) return "medio";
    return "alto";
  };

  const level:string = getLevel();

  const getOutlineColor = ():string => {
    switch (level) {
      case "bajo":
        return "outline-green-500"; // Verde oscuro para bajo
      case "medio":
        return "outline-yellow-500"; // Amarillo oscuro para medio
      case "alto":
        return "outline-red-500"; // Rojo oscuro para alto
      default:
        return "outline-gray-300"; // Gris oscuro por defecto
    }
  };

  return (
    <div className="w-full max-w-md p-2">
      <div
        className={`p-4 rounded-xl text-white font-semibold ${getColor(level)} flex items-center justify-center space-x-4
        outline outline-4 outline-offset-2 ${getOutlineColor()}`}
      >
        <div className="text-center">
          <p className="text-xl">{text}</p>
        </div>
      </div>
    </div>
  );
};

export default StatusPrincipal;

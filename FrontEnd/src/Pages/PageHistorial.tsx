import React, { useEffect, useState } from "react";
import { useLocation } from "wouter";
import AppSettings from "../Configuration/AppSettings";

interface Resultado {
  idPersona: number;
  idResultado: number;
  resultadoEnergia: number;
  resultadoConsumo: number;
  resultadoResiduos: number;
  resultadoFinal: number;
  fechaResultado: string;
}

interface ResultadosTableProps {
  resultados: Resultado[];
}

const ResultadosTable: React.FC<ResultadosTableProps> = ({ resultados }) => {
  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">

    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {resultados.map((resultado) => (
      <div key={resultado.idResultado} className="p-4 border rounded-lg shadow-md bg-white">
        <h2 className="text-lg font-bold mb-2">{new Date(resultado.fechaResultado).toLocaleDateString()}</h2>
        <h2 className="text-lg font-bold mb-2">Consumo de CO₂</h2>
        <p><strong>Energía:</strong> {resultado.resultadoEnergia } kg de CO₂ eq</p>
        <p><strong>Consumo:</strong> {resultado.resultadoConsumo} kg de CO₂ eq</p>
        <p><strong>Residuos:</strong> {resultado.resultadoResiduos} kg de CO₂ eq</p>
        <p className="font-bold"><strong>Total:</strong> {resultado.resultadoFinal} kg de CO₂ eq</p>
       
      </div>
    ))}
  </div>
  </div>
  );
};

const ResultadosPage: React.FC = () => {
    const [, setLocation] = useLocation();
  const [resultados, setResultados] = useState<Resultado[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token"); // O sessionStorage
    if (!token) {
      setLocation("/login"); 
    } else {
    fetch(`${AppSettings.history}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        token: token,
      })
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.exito) {
          setResultados(data.resultados);
        }
      })
      .catch((error) => console.error("Error al obtener los resultados:", error));
    }
  }, []);

  return <ResultadosTable resultados={resultados} />;
};

export default ResultadosPage;

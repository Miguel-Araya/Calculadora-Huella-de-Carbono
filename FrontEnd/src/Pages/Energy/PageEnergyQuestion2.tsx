import { useRef, useState, useEffect } from "react";
import ButtonQuestion from "../../Components/ButtonQuestion";
import QuestionLabel from "../../Components/LabelQuestion";
import { useLocation } from "wouter";
import EnergyKeys from "../../Storage/EnergyKeys.json";
import GeneralKeys from "../../Storage/GeneralKeys.json";
import { Toaster, toast } from "sonner"; // Importamos Sonner

const PageWoodStoveConsumption = () => {
  const [, navigate] = useLocation();
  const [selectedOption, setSelectedOption] = useState<string>("");
  const woodConsumption = useRef<number>(-1);

  // Datos fijos
  const co2PerKgWood: number = 1.47; // kg de CO2 por kg de leña
  const woodPerDayPerPerson: number = 1.25; // kg de leña consumidos por persona por día
  const daysPerYear: number = 365;

  // Obtener el número de personas del localStorage
  const quantityPersonHome: number = parseInt(
    localStorage.getItem(GeneralKeys.householdMembers) || "3",
    10
  );

  const [remainingOptions, setRemainingOptions] = useState<string[]>([]);
  // Solo cargar las opciones al montar el componente, sin modificarlas
  useEffect(() => {
    const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
    const token = localStorage.getItem("token"); // O sessionStorage
    if (!token) {
      navigate("/login"); 
    }
    
    if (savedOptions) {
      const parsedOptions = JSON.parse(savedOptions);
      setRemainingOptions(parsedOptions);
      remainingOptions
    }
  }, []);
  const totalCalculations = () =>{
    let totalEnergyConsumption = 0;

    Object.entries(EnergyKeys.questions).forEach(([key, value]) => {
        if (key !== "energySavingPractices") {
            const storedValue = Number(JSON.parse(localStorage.getItem(value) || "0"));
            totalEnergyConsumption += isNaN(storedValue) ? 0 : storedValue;
        }
    });

    localStorage.setItem(EnergyKeys.total, JSON.stringify(totalEnergyConsumption));
}

  const handleCheckboxChange = (value: string) => {
    setSelectedOption((prevState) => (prevState === value ? "" : value));
  };

  const calculateWoodConsumption = (daysPerWeek: number) => {
    // Aplicar la fórmula proporcionada: (((person * (day * 1.25)) * 365) * 1.47)
    const yearlyConsumption =
      quantityPersonHome *
      (daysPerWeek * woodPerDayPerPerson) *
      daysPerYear *
      co2PerKgWood;
    // Almacenar el resultado en la referencia
    woodConsumption.current = yearlyConsumption;
  };

  const storeWoodConsumption = (woodConsumption: number) => {
    localStorage.setItem(
      EnergyKeys.questions.wood,
      JSON.stringify(woodConsumption)
    );
  };

  const handleNext = () => {
    if (!selectedOption) {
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
    // Guardar el consumo de leña en localStorage
    storeWoodConsumption(woodConsumption.current);
    // Obtener y actualizar las opciones previas
    const previousOptions = localStorage.getItem(
      EnergyKeys.questions.opcionsPrevious
    );
    let parsedPreviousOptions = previousOptions
      ? JSON.parse(previousOptions)
      : [];
    // Agregar "Cocina de leña" a opcionsPrevious si no está presente
    if (!parsedPreviousOptions.includes("Cocina de leña")) {
      parsedPreviousOptions.push("Cocina de leña");
      localStorage.setItem(
        EnergyKeys.questions.opcionsPrevious,
        JSON.stringify(parsedPreviousOptions)
      );
    }
    // Obtener y actualizar las opciones restantes
    const savedOptions = localStorage.getItem(EnergyKeys.questions.opcions);
    if (savedOptions) {
      let parsedOptions = JSON.parse(savedOptions);
      // Eliminar "Cocina de leña" de las opciones restantes
      parsedOptions = parsedOptions.filter(
        (option: string) => option !== "Cocina de leña"
      );
      localStorage.setItem(
        EnergyKeys.questions.opcions,
        JSON.stringify(parsedOptions)
      );
      // Determinar la siguiente página
      const nextPageOption = parsedOptions[0];
      if (parsedOptions.length === 0) {
        totalCalculations();
        navigate("/consumption1");
        return;
      }
      let route = "";
      switch (nextPageOption) {
        case "Cocina de gas":
          route = "/energyQuestion3";
          break;
        case "Cocina eléctrica":
          route = "/energyQuestion5";
          break;
        default:
          console.error("Opción no válida");
          return;
      }
      navigate(route);
    }
  };

  const handlePrevious = () => {
    // Validar si opcionsPrevious está vacío
    const previousOptions = localStorage.getItem(
      EnergyKeys.questions.opcionsPrevious
    );
    const parsedPreviousOptions = previousOptions
      ? JSON.parse(previousOptions)
      : [];

    // Si opcionsPrevious está vacío o es un array vacío, redirigir a la página 1
    if (!previousOptions || parsedPreviousOptions.length === 0) {
      //localStorage.clear(); // Limpiamos los datos ingresados en el local
      navigate("/energyQuestion1");
      return;
    }
    // Si hay opciones previas, eliminar la última opción y actualizar localStorage
    parsedPreviousOptions.pop();
    localStorage.setItem(
      EnergyKeys.questions.opcionsPrevious,
      JSON.stringify(parsedPreviousOptions)
    );
    localStorage.clear();
    // Redirigir a la página anterior
    navigate("/energyQuestion1");
  };

  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
<div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
      <Toaster visibleToasts={1} />
      <QuestionLabel labelText="¿Cuántos días a la semana utiliza la cocina de leña?" />
      <div className="space-y-2 mt-3">
        {["De 1 a 2 días", "De 3 a 4 días", "De 5 a 7 días"].map(
          (option, index) => (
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
                  // Usar el valor más alto de cada opción
                  const daysPerWeek = index === 0 ? 2 : index === 1 ? 4 : 7;
                  calculateWoodConsumption(daysPerWeek);
                }}
              />
              <label htmlFor={option}>{option}</label>
            </div>
          )
        )}
      </div>
     
      <div className="flex justify-between mt-6">
    <ButtonQuestion text="Anterior" onClick={handlePrevious} />
    <ButtonQuestion text="Siguiente" onClick={handleNext} />
</div>
    </div>
    </div>
  );
};

export default PageWoodStoveConsumption;

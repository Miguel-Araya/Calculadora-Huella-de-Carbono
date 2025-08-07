//import { Link } from "wouter";
//import { useEffect } from "react";
import { useLocation } from "wouter";

function PagePrincipal() {

  const [, navigate] = useLocation();

  function validateLogin() {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }else{
      navigate("/generalquestion");
    }
  }

  return (
    <div className="flex flex-col justify-center items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
      {/* Logo */}
      <div className="flex flex-col items-center">
        <img
          src="huellacarbono.png" // Ruta correcta de la imagen
          alt="Huella de Carbono"
          className="w-40 h-40 mb-2"
        />
      </div>

      {/* Información */}
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold mb-2">HUELLA DE CARBONO</h1>
        <p className="text-md">
          La Huella de Carbono es un indicador ambiental que mide las emisiones
          de gases de efecto invernadero producidas por las personas en
          diferentes ámbitos, como sus actividades diarias. Estos gases se
          acumulan en la atmósfera.
        </p>

        <h2 className="mt-4 text-lg font-semibold">
          ¿Por qué es importante calcularla?
        </h2>
        <p className="text-md">
          Conocer nuestra huella de carbono nos ayuda a tomar conciencia sobre
          nuestro impacto en el calentamiento global y nos permite adoptar
          medidas para reducir nuestra contaminación.
        </p>
      </div>

      {/* Botón "Siguiente" */}
      <div className="mt-4">
        <button
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full shadow-md text-lg transition-all"
          onClick={validateLogin}
        >
          Siguiente
        </button>

      </div>
    </div>
  );
}

export default PagePrincipal;

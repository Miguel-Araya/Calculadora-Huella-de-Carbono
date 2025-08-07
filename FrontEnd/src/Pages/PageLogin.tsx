import { useContext } from "react";
import { FieldError, useForm } from "react-hook-form";
import InputRegister from "../Components/InputRegister";
import Button from "../Components/ButtonRegister";
import axios from "axios";
import { useLocation } from "wouter";
import { AuthContext } from "../Pages/AuthContext"; 
import { Toaster, toast } from "sonner";
import AppSettings from "../Configuration/AppSettings";

function PageLogin() {
  const [, setLocation] = useLocation();
  const authContext = useContext(AuthContext);
  if (!authContext) {
    console.error("AuthContext es null. Asegúrate de que AuthProvider envuelve el componente.");
    return null;
  }

  const { login } = authContext; 

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    const payload = {
      correo: data.correoElectronico,
      contrasenia: data.contrasenia,
    };
    try {
      const response = await axios.post(
        `${AppSettings.login}`,
        JSON.stringify(payload),
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      console.log("Respuesta del servidor:", response.data);
      if (response.status === 200 || response.status === 201) {
        const token = response.data.token;
        login(token); // ← Guardar el token en el contexto y localStorage
        reset();
        setLocation("/home");
      }
    } catch (error) {
      console.error("Error al enviar datos:", error);
      toast.error("Credenciales Incorrectas", {
        style: {
          background: "#FF4D4D", // Fondo rojo para errores
          color: "#FFFFFF", // Texto blanco
          border: "2px solid #FF1A1A", // Borde rojo oscuro
          borderRadius: "8px", // Bordes redondeados
          padding: "16px", // Espaciado interno
        },duration: 3000, // Duración en milisegundos
      });
    }
  });

  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Iniciar sesión</h2>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <InputRegister
            type="email"
            id="correoElectronico"
            label="Correo"
            register={register("correoElectronico", {
              required: { value: true, message: "El correo es necesario" },
              minLength: { value: 15, message: "El correo debe tener al menos 15 caracteres" },
              maxLength: { value: 100, message: "Excedió el número permitido de caracteres" },
              pattern: {
                value: /^[a-zA-Z0-9._]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}$/,
                message: "Correo no es válido",
              },
            })}
            error={errors.correoElectronico as FieldError | undefined}
          />

          <InputRegister
            type="password"
            id="contrasenia"
            label="Contraseña"
            register={register("contrasenia", {
              required: { value: true, message: "La contraseña es necesaria" },
              minLength: { value: 10, message: "Debe tener al menos 10 caracteres" },
              maxLength: { value: 25, message: "Excedió el número permitido de caracteres" },
              pattern: {
                value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^*]).{8,}$/,
                message: "Debe incluir mayúsculas, minúsculas, números y símbolos",
              },
            })}
            error={errors.contrasenia as FieldError | undefined}
          />

          <div className="flex justify-center mt-4">
            <Button text="Iniciar sesión" />
          </div>
        </form>

        <div className="mt-4 text-center">
          <p className="mt-4">
            ¿No tienes cuenta?{" "}
            <a href="/register" className="text-blue-600 hover:underline">
              Regístrate
            </a>
          </p>
        </div>
      </div>
      <Toaster 
      theme="dark"
      position="top-center"
      duration={3000}
      visibleToasts={2}
      />
    
    </div>
  );
}

export default PageLogin;

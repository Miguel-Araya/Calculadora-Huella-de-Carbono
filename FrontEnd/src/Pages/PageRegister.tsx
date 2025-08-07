import { FieldError, useForm } from "react-hook-form";
import InputRegister from "../Components/InputRegister";
import Button from "../Components/ButtonRegister";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { useLocation } from "wouter";
import AppSettings from "../Configuration/AppSettings"

function PageRegister() {
  const [, setLocation] = useLocation();
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const onSubmit = handleSubmit(async (data) => {
    const payload = {
      idPersona: 0,
      nombre: data.name,
      primerApellido: data.primerApellido,
      segundoApellido: data.segundoApellido,
      correoElectronico: data.correoElectronico,
      edad: data.edad,
      contrasenia: data.contrasenia,
      ubicacion: data.ubicacion
    };

    try {
      const response = await axios.post(
        `${AppSettings.register}`,
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.exito) {
        toast.success(response.data.mensaje);
        setLocation("/login");
      } else {
        console.log("Respuesta del servidor:", response.data);
        toast.error(response.data.mensaje, {
          style: {
            background: "#FF4D4D", // Fondo rojo para errores
            color: "#FFFFFF", // Texto blanco
            border: "2px solid #FF1A1A", // Borde rojo oscuro
            borderRadius: "8px", // Bordes redondeados
            padding: "16px", // Espaciado interno
          }, duration: 3000, // Duración en milisegundos
        });
      }

    } catch (error) {
      console.error("Error al enviar datos:", error);
      toast.error("Error al enviar datos");
    }
  });

  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
      <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Registro</h2>
        <form onSubmit={onSubmit} className="grid grid-cols-2 gap-4">

          <InputRegister type="text" id="name" label="Nombre"
            register={register("name", {
              required: "Nombre es requerido",
              minLength: { value: 2, message: "Nombre debe tener al menos 2 caracteres" },
              maxLength: { value: 15, message: "Excedió el número permitido de caracteres" }
            })}
            error={errors.name as FieldError | undefined}
          />

          <InputRegister type="text" id="primerApellido" label="Primer Apellido"
            register={register("primerApellido", {
              required: "El apellido es requerido",
              minLength: { value: 4, message: "El Apellido debe tener al menos 4 caracteres" },
              maxLength: { value: 15, message: "Excedió el número permitido de caracteres" }
            })}
            error={errors.primerApellido as FieldError | undefined}
          />

          <InputRegister type="text" id="segundoApellido" label="Segundo Apellido"
            register={register("segundoApellido", {
              required: "El apellido es requerido",
              minLength: { value: 4, message: "El Apellido debe tener al menos 4 caracteres" },
              maxLength: { value: 15, message: "Excedió el número permitido de caracteres" }
            })}
            error={errors.segundoApellido as FieldError | undefined}
          />

          <InputRegister type="text" id="ubicacion" label="Ubicación"
            register={register("ubicacion", {
              required: "La dirección es requerida",
              minLength: { value: 20, message: "La dirección debe tener al menos 20 caracteres" },
              maxLength: { value: 100, message: "Excedió el número permitido de caracteres" }
            })}
            error={errors.ubicacion as FieldError | undefined}
          />

          <InputRegister type="date" id="edad" label="Fecha de nacimiento"
            register={register("edad", {
              required: "La fecha de nacimiento es necesaria",
              validate: (value) => { const date = new Date(value); const now = new Date(); const diff = now.getFullYear() - date.getFullYear(); return diff >= 18 || "Debe ser mayor de edad"; }
            })}
            error={errors.edad as FieldError | undefined}
          />

          <InputRegister type="email" id="correoElectronico" label="Correo"
            register={register("correoElectronico", {
              required: "El correo es necesario",
              minLength: { value: 15, message: "El correo debe tener al menos 15 caracteres" },
              maxLength: { value: 100, message: "Excedió el número permitido de caracteres" },
              pattern: { value: /^[a-zA-Z0-9._]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}$/, message: "Correo no es válido" }
            })}
            error={errors.correoElectronico as FieldError | undefined}
          />

          <InputRegister
            type="password"
            id="contrasenia"
            label="Contraseña"
            register={register("contrasenia", {
              required: "La contraseña es necesaria",
              minLength: { value: 10, message: "La contraseña debe tener al menos 10 caracteres" },
              maxLength: { value: 25, message: "La contraseña excedió el número permitido de caracteres" },
              pattern: {
                value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[.;,!]).{10,25}$/,
                message: "La contraseña debe incluir al menos una mayúscula, una minúscula, un número y uno de estos caracteres: .;,!"
              }
            })}
            error={errors.contrasenia as FieldError | undefined}
          />

          <InputRegister
            type="password"
            id="confirm"
            label="Confirme la Contraseña"
            register={register("confirm", {
              required: "La confirmación es necesaria",
              minLength: { value: 10, message: "La contraseña debe tener al menos 10 caracteres" },
              maxLength: { value: 25, message: "La contraseña excedió el número permitido de caracteres" },
              validate: (value) => value === watch("contrasenia") || "Las contraseñas no coinciden",
              pattern: {
                value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[.;,!]).{10,25}$/,
                message: "La contraseña debe incluir al menos una mayúscula, una minúscula, un número y uno de estos caracteres: .;,!"
              }
            })}
            error={errors.confirm as FieldError | undefined}
          />

          <div className="col-span-2 flex justify-center space-x-4">
            <Button text="Registrar" />
          </div>
        </form>
        <div className="mt-4 text-center">
          <p className="mt-4">
            ¿Ya tienes una cuenta?{" "}
            <a href="/login" className="text-blue-600 hover:underline">
              Iniciar sesión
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

export default PageRegister;

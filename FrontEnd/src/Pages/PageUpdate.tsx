import { FieldError, useForm } from "react-hook-form";
import InputRegister from "../Components/InputRegister";
import Button from "../Components/ButtonRegister";
import  axios  from "axios";
import { useEffect } from "react";
import { useLocation } from "wouter"; 
import { Toaster, toast } from "sonner";
import AppSettings from "../Configuration/AppSettings";
function PageRegister() {
    const [, setLocation] = useLocation();
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm();


  
  useEffect(() => {
    const token = localStorage.getItem("token"); // O sessionStorage
    if (!token) {
      setLocation("/login"); 
    } else {
      
        axios
        .post(`${AppSettings.findUser}`, { token })
        .then((response) => {
          const data = response.data;
      
          // 🔹 Convertir fecha de "2001-01-10T00:00:00" a "2001-01-10"
          if (data.edad) {
            data.edad = data.edad.split("T")[0]; // Extraer solo "yyyy-MM-dd"
          }
      
          reset(data); // Cargar datos en el formulario
        })
        .catch((error) => {
          console.error("Error al obtener datos del usuario:", error);
        });
      
    }
  }, [setLocation, reset]);
  const onSubmit = handleSubmit(async (data) => {
    const payload = {
        token: localStorage.getItem("token"),
      nombre: data.nombre,
      primerApellido: data.primerApellido,
      segundoApellido: data.segundoApellido,
      correoElectronico: data.correoElectronico,
      edad: data.edad,
      contrasenia: data.contrasenia,
      ubicacion: data.ubicacion
    };
  
    try {
      const response = await axios.post(
        `${AppSettings.updateUser}`,
        JSON.stringify(payload),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if(response.data.exito){
        localStorage.setItem("token", '');
        toast.success(response.data.mensaje);
        setLocation("/login"); 
      }else{
        console.log("Respuesta del servidor:", response.data);
        toast.error(response.data.mensaje, {
          style: {
            background: "#FF4D4D", // Fondo rojo para errores
            color: "#FFFFFF", // Texto blanco
            border: "2px solid #FF1A1A", // Borde rojo oscuro
            borderRadius: "8px", // Bordes redondeados
            padding: "16px", // Espaciado interno
          },duration: 3000, // Duración en milisegundos
        });
      }
      reset();
    } catch (error) {
      console.error("Error al enviar datos:", error);
    }
  });


  return (
    <div className="flex flex-col items-center bg-gradient-to-b from-green-100 to-green-200 text-gray-800 px-6 py-10 gap-y-6 min-h-[95vh]">
            <div className="bg-white p-10 rounded-lg shadow-lg w-full max-w-3xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Datos Personales</h2>
      <form onSubmit={onSubmit} className="grid grid-cols-2 gap-4">
        {/* espacio para recolecar el nombre*/}
        <InputRegister
          type="text"
          id="nombre"
          label="Nombre"
          register={register("nombre", {
            required: { value: true, message: "Nombre es requerido" },
            minLength: { value: 2, message: "Nombre debe tener al menos 2 caracteres" },
            maxLength: { value: 15, message: "Excedió el número permitido de caracteres" },
          })}
            error={errors.nombre as FieldError | undefined}
        />
        {/* espacio para recolecar el apellido*/}
        <InputRegister
          type="text"
          id="primerApellido"
          label="Primer Apellido"
          register={register("primerApellido", {
            required: { value: true, message: "El apellido es requerido" },
            minLength: { value: 4, message: "El Apellido debe tener al menos 4 caracteres" },
            maxLength: { value: 15, message: "Excedió el número permitido de caracteres" },
          })}
          error={errors.primerApellido as FieldError | undefined}
        />
        {/* espacio para recolecar el cedula*/}
        <InputRegister
          type="text"
          id="segundoApellido"
          label="Segundo Apellido"
          register={register("segundoApellido", {
            required: { value: true, message: "El apellido es requerido" },
            minLength: { value: 4, message: "El Apellido debe tener al menos 4 caracteres" },
            maxLength: { value: 15, message: "Excedió el número permitido de caracteres" },
          })}
          error={errors.segundoApellido as FieldError | undefined}
        />
       
        {/* espacio para recolecar la direccion*/}
        <InputRegister
          type="text"
          id="ubicacion"
          label="Ubicacion"
          register={register("ubicacion", {
            required: { value: true, message: "La dirreccion es requerido" },
            minLength: { value: 20, message: "La dirreccion debe tener al menos 20 caracteres" },
            maxLength: { value: 100, message: "Excedió el número permitido de caracteres" },
          })}
          error={errors.ubicacion as FieldError | undefined}
        />
           {/* espacio para recolecar el nombre*/}
           <InputRegister
          type="date"
          id="edad"
          label="Fecha de nacimiento"
          register={register("edad", {
            required: { value: true, message: "La contrasenia es necesaria" },
            validate: (value) => {
              const date = new Date(value);
              const now = new Date();
              const diff = now.getFullYear() - date.getFullYear();
              return diff >= 18 || "debe ser mayor de edad";
            },
          })}
          error={errors.edad as FieldError | undefined}
        />
        {/* espacio para recolecar el correo*/}
        <InputRegister
          type="email"
          id="correoElectronico"
          label="Correo"
          register={register("correoElectronico", {
            required: { value: true, message: "El correo es necesario" },
            minLength: { value: 15, message: "el correo debe tener al menos 15 caracteres" },
            maxLength: { value: 100, message: "Excedió el número permitido de caracteres" },
            pattern: { value: /^[a-zA-Z0-9._]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,4}$/, message: "correo no es valido",
            },
          })}
          error={errors.correoElectronico as FieldError | undefined}
        />
       
        {/* espacio para recolecar la contrase;a*/}
        <InputRegister
          type="password"
          id="contrasenia"
          label="Contrasenia"
          register={register("contrasenia", {
            required: { value: true, message: "La contrasenia es necesaria" },
            minLength: { value: 10, message: "La contrasenia debe tener al menos 10 caracteres" },
            maxLength: { value: 25, message: "La contresenia excedió el número permitido de caracteres" },
            pattern: { value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^*]).{8,}$/, message: "La contrasenia no es valida",
            },
          })}
          error={errors.contrasenia as FieldError | undefined}
        />
        
        {/* espacio para recolecar el nombre*/}
        <InputRegister
          type="password"
          id="confirm"
          label="Confirme la Contrasenia"
          register={register("confirm", {
            required: { value: true, message: "La contrasenia es necesaria" },
            minLength: { value: 10, message: "La contrasenia debe tener al menos 10 caracteres" },
            maxLength: { value: 25, message: "La contresenia excedió el número permitido de caracteres" },
            validate: (value) =>
            value == watch("contrasenia") || "las contrasenas no coinciden",
            pattern: { value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^*]).{8,}$/, message: "La contrasenia no es valida",
            },
          })}
          error={errors.confirm as FieldError | undefined}
        />
      
     
      <div className="col-span-2 flex justify-end space-x-4">
            <Button text="Actualizar" />
          </div>
      </form>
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
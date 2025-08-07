using ProyectoGestionCambioClimatico.BC.Modelos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BC.ReglasDeNegocio
{
    public class ReglasPersona
    {
        public static async Task<(bool, string)> ValidarPersona(Persona persona)
        {
            if (persona.IDPersona==0) {
                return (false, "La identificación unica de la persona esta incorrecta");
            }
            if (persona.Nombre == "")
            {
                return (false, "El nombre de la persona esta vacío");
            }
            if (persona.PrimerApellido == "")
            {
                return (false, "El primer apellido de la persona esta vacío");
            }
            if (persona.SegundoApellido == "")
            {
                return (false, "El segundo apellido de la persona esta vacío");
            }
            if (persona.Edad.Year - DateTime.Now.Year >10)
            {
                return (false, "La edad de la persona no es valida");
            }
            if (persona.CorreoElectronico == "")
            {
                return (false, "El correo de la persona esta vacío");
            }
            if (persona.Contrasenia == "")
            {
                return (false, "La contraseña de la persona no es valida");
            }
            return (true, "");
        }
    }
}

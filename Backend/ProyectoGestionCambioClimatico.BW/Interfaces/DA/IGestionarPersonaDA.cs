using ProyectoGestionCambioClimatico.BC.Modelos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BW.Interfaces.DA
{
    public interface IGestionarPersonaDA
    {
        Task<(bool, string)> registrarPersona(Persona persona);
        Task<(bool, string)> actualizarPersona(Persona persona);
        Task<(bool, string)> eliminarPersona(int IDPersona);
        Task<(bool, Persona)> buscarPersona(int IDPersona);
        Task<(bool, int)> IniciarSesionPersona(string correo, string contrasenia);
    }
}

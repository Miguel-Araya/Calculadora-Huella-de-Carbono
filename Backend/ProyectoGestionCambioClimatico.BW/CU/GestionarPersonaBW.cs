using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.BW.Interfaces.BW;
using ProyectoGestionCambioClimatico.BW.Interfaces.DA;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BW.CU
{
    public class GestionarPersonaBW: IGestionarPersonaBW
    {
        private readonly IGestionarPersonaDA _DA;
        public GestionarPersonaBW(IGestionarPersonaDA DA)
        {
            _DA = DA;
        }

        public Task<(bool, string)> actualizarPersona(Persona persona)
        {
            return _DA.actualizarPersona(persona);
        }

        public async  Task<(bool, Persona)> buscarPersona(int IDPersona)
        {
           return await _DA.buscarPersona(IDPersona);
        }

        public Task<(bool, string)> eliminarPersona(int IDPersona)
        {
            return _DA.eliminarPersona(IDPersona);
        }

        public async Task<(bool, int)> IniciarSesionPersona(string correo, string contrasenia)
        {
            return await _DA.IniciarSesionPersona(correo, contrasenia);
        
        }

        public Task<(bool, string)> registrarPersona(Persona persona)
        {
            return _DA.registrarPersona(persona);
        }


      
    }
}

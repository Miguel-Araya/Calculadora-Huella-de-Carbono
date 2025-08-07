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
    public class GestionarResultadoBW : IGestionarResultadosBW
    {
        private readonly IGestionarResultadosDA _DA;
        public GestionarResultadoBW(IGestionarResultadosDA gestionarResultadosDA)
        {
            _DA = gestionarResultadosDA;
        }

        public Task<(bool, string)> actualizarResultados(Resultados resultados)
        {
           return _DA.actualizarResultados(resultados);
        }

        public Task<(bool, string)> eliminarResultados(Resultados resultados)
        {
            return _DA.eliminarResultados(resultados);
        }

        public Task<(bool, IEnumerable<Resultados>)> filtrarResultados(int IDPersona)
        {
            return _DA.filtrarResultados(IDPersona);
        }

        public Task<(bool, string)> registrarResultados(Resultados resultados)
        {
            return _DA.registrarResultados(resultados);
       }
    }
}

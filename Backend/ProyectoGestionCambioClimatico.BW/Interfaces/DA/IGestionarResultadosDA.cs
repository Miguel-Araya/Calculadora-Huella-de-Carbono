using ProyectoGestionCambioClimatico.BC.Modelos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BW.Interfaces.DA
{
    public interface IGestionarResultadosDA
    {
        Task<(bool, string)> registrarResultados(Resultados resultados);
        Task<(bool, string)> eliminarResultados(Resultados resultados);
        Task<(bool, string)> actualizarResultados(Resultados resultados);
        Task<(bool, IEnumerable<Resultados>)> filtrarResultados(int IDPersona);
    }
}

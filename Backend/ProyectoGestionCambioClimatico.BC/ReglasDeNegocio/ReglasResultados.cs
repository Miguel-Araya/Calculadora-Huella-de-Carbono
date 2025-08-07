using ProyectoGestionCambioClimatico.BC.Modelos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BC.ReglasDeNegocio
{
    public class ReglasResultados
    {
        public static async Task<(bool, string)> ValidarResulatados(Resultados resultados){
            if (resultados.IDPersona == 0)
            {
                return (false, "La persona no es valida");
            }
            if(resultados.ResultadoEnergia < 0)
            {
                return (false, "Los resultados de Energía no son validos");
            }
             if (resultados.ResultadoConsumo < 0)
                {
                    return (false, "Los resultados de Consumo no son validos");
                }
            if (resultados.ResultadoResiduos < 0)
            {
                return (false, "Los resultados de Residuos no son validos");
            }
            if (resultados.ResultadoFinal < 0)
            {
                return (false, "Los resultados totales no son validos");
            }
            return (true, "");
        }
    }
}

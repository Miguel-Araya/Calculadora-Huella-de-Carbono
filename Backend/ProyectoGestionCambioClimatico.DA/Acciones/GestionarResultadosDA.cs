using Microsoft.EntityFrameworkCore;
using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.BW.Interfaces.BW;
using ProyectoGestionCambioClimatico.BW.Interfaces.DA;
using ProyectoGestionCambioClimatico.DA.Contexto;
using ProyectoGestionCambioClimatico.DA.Entidades;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.DA.Acciones
{
    public class GestionarResultadosDA : IGestionarResultadosDA
    {
        private readonly CambioClimaticoContexto contexto;
        public GestionarResultadosDA(CambioClimaticoContexto cambioClimaticoContexto)
        {
            contexto = cambioClimaticoContexto;
        }

        public async Task<(bool, string)> actualizarResultados(Resultados resultados)
        {
            throw new NotImplementedException();
        }

        public async Task<(bool, string)> eliminarResultados(Resultados resultados)
        {
            throw new NotImplementedException();
        }

        public async Task<(bool, IEnumerable<Resultados>)> filtrarResultados(int IDPersona)
        {
            // Filtrar los resultadosDA asincrónicamente
            var resultadosDA = await contexto.resultadosDAs
                .Where(p => p.IDPersona == IDPersona)
                .ToListAsync();

          
            if (!resultadosDA.Any())
            {
                return (false, Enumerable.Empty<Resultados>());
            }

            // Transformar los resultadosDA en Resultados
            var resultados = resultadosDA.Select(da => new Resultados
            {
                IDResultado = da.IDResultado,
                ResultadoConsumo = da.ResultadoConsumo,
                ResultadoEnergia = da.ResultadoEnergia,
                ResultadoResiduos = da.ResultadoResiduos,
                ResultadoFinal = da.ResultadoFinal,
                FechaResultado = da.FechaResultado
            });

            return (true, resultados);
        }

        public async Task<(bool, string)> registrarResultados(Resultados resultados)
        {
            Entidades.ResultadosDA resultadosDA = new()
            {
                ResultadoEnergia = resultados.ResultadoEnergia,
                ResultadoConsumo = resultados.ResultadoConsumo,
                ResultadoResiduos = resultados.ResultadoResiduos,
                ResultadoFinal = resultados.ResultadoFinal,
                FechaResultado = resultados.FechaResultado,
                IDPersona = resultados.IDPersona
            };
            contexto.resultadosDAs.Add(resultadosDA);
            return (await contexto.SaveChangesAsync()>0,"Registro Exitoso");
        }
    }
}

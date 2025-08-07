using ProyectoGestionCambioClimatico.API.DTOs;
using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.DA.Entidades;

namespace ProyectoGestionCambioClimatico.API.Utilitarios
{
    public class ResultadosDTOMapper
    {
        public static async Task<Resultados> DTOtoResultado(ResultadosDTO resultadosDTO)
        {
            return new Resultados
            {
                IDResultado = resultadosDTO.IDResultado,
                ResultadoConsumo = resultadosDTO.ResultadoConsumo,
                ResultadoEnergia = resultadosDTO.ResultadoEnergia,
                ResultadoResiduos = resultadosDTO.ResultadoResiduos,
                ResultadoFinal = resultadosDTO.ResultadoFinal,
                FechaResultado = resultadosDTO.FechaResultado,
                IDPersona = resultadosDTO.IDPersona,
            };
        }
        public static async Task<ResultadosDTO> ResultadosToDTO(Resultados resultados)
        {
            return new ResultadosDTO
            {
                IDResultado = resultados.IDResultado,
                ResultadoConsumo = resultados.ResultadoConsumo,
                ResultadoEnergia = resultados.ResultadoEnergia,
                ResultadoResiduos = resultados.ResultadoResiduos,
                ResultadoFinal = resultados.ResultadoFinal,
                FechaResultado = resultados.FechaResultado,
                IDPersona = resultados.IDPersona,
            };
        }
        public static async Task<ResultadosDTO> RTToDTO(ResultadoTokenDTO dto, int idPersona)
        {
            return new ResultadosDTO
            {
                IDResultado = dto.IDResultado,
                ResultadoConsumo = dto.ResultadoConsumo,
                ResultadoEnergia = dto.ResultadoEnergia,
                ResultadoResiduos = dto.ResultadoResiduos,
                ResultadoFinal = dto.ResultadoFinal,
                FechaResultado = dto.FechaResultado,
                IDPersona = idPersona,
            };
        }
    }
}

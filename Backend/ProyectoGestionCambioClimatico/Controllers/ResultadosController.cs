using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ProyectoGestionCambioClimatico.API.DTOs;
using ProyectoGestionCambioClimatico.API.Utilitarios;
using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.BW.CU;
using ProyectoGestionCambioClimatico.BW.Interfaces.BW;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;

namespace ProyectoGestionCambioClimatico.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ResultadosController : ControllerBase
    {
        private readonly IGestionarResultadosBW gestionarResultadosBW;

        public ResultadosController(IGestionarResultadosBW gestionarResultadosBW)
        {
            this.gestionarResultadosBW = gestionarResultadosBW;
        }

        [HttpPost]
        [Route("RegistrarResultados")]
        public async Task<IActionResult> RegistrarPersona(ResultadoTokenDTO resultadosTokenDTO)
        {
            // 1. Decodificar el token y obtener los claims
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(resultadosTokenDTO.token);

            // 2. Extraer el claim del usuario (ajustar según cómo se generó el token)
            var idPersonaClaim = jwtToken.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
            if (idPersonaClaim == null)
            {
                throw new Exception("Token inválido: no contiene el ID de la persona.");
            }
            int idPersona = int.Parse(idPersonaClaim.Value);
            ResultadosDTO resultadosDTO = await ResultadosDTOMapper.RTToDTO(resultadosTokenDTO, idPersona);

           
            var respuesta = await gestionarResultadosBW.registrarResultados(await ResultadosDTOMapper.DTOtoResultado(resultadosDTO));
            return Ok(respuesta);
        }
        [HttpPost]
        [Route("FiltrarResultados")]
        public async Task<IActionResult> FiltrarResultados(Token token)
        {
            // 1. Decodificar el token y obtener los claims
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(token.token);

            // 2. Extraer el claim del usuario (ajustar según cómo se generó el token)
            var idPersonaClaim = jwtToken.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
            if (idPersonaClaim == null)
            {
                throw new Exception("Token inválido: no contiene el ID de la persona.");
            }

            int idPersona = int.Parse(idPersonaClaim.Value);
            Console.WriteLine(idPersona);
            var respuesta = await gestionarResultadosBW.filtrarResultados(idPersona);
            Console.WriteLine(respuesta);
            return Ok(new
            {
                exito = respuesta.Item1,
                resultados = respuesta.Item2
            });

        }
    }
}

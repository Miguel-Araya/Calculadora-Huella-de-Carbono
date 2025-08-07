using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using ProyectoGestionCambioClimatico.API.Configuracion;
using ProyectoGestionCambioClimatico.API.DTOs;
using ProyectoGestionCambioClimatico.API.Utilitarios;
using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.BW.Interfaces.BW;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace ProyectoGestionCambioClimatico.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PersonaController : ControllerBase
    {
        private readonly IGestionarPersonaBW gestionarPersonaBW;
        public PersonaController(IGestionarPersonaBW gestionarPersonaBW)
        {
            this.gestionarPersonaBW = gestionarPersonaBW;
        }
        [HttpPost]
        [Route("RegistrarPersona")]
        public async Task<IActionResult> RegistrarPersona(PersonaDTO personaDTO)
        {
            (bool, string) resultado = await gestionarPersonaBW.registrarPersona(await PersonaDTOMapper.DTOtoPersona(personaDTO));
            var respuesta = new RespuestaDTO
            {
                Exito = resultado.Item1,
                Mensaje = resultado.Item2
            };
            return Ok(respuesta);
        }
        [HttpPost]
        [Route("IniciarSesion")]
        public async Task<IActionResult> IniciarSesion(LoginDTO loginDTO)
        {
            var(success, userId) = await gestionarPersonaBW.IniciarSesionPersona(loginDTO.correo, loginDTO.contrasenia);

            if (!success)
                return Unauthorized(new { message = "Credenciales incorrectas" });

            var token = GenerarTokenJWT(userId, loginDTO.correo);
            return Ok(new { token });
        }
        [HttpPost]
        [Route("ActualizarPersona")]
        public async Task<IActionResult> ActualizarPersona(PersonaUpdateDTO personaUpdateDTO)
        {
            var handler = new JwtSecurityTokenHandler();
            var jwtToken = handler.ReadJwtToken(personaUpdateDTO.token);

            // 2. Extraer el claim del usuario (ajustar según cómo se generó el token)
            var idPersonaClaim = jwtToken.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
            if (idPersonaClaim == null)
            {
                throw new Exception("Token inválido: no contiene el ID de la persona.");
            }

            int idPersona = int.Parse(idPersonaClaim.Value);
            PersonaDTO personaDTO = new PersonaDTO
            {
                IDPersona = idPersona,
                Nombre = personaUpdateDTO.Nombre,
                PrimerApellido = personaUpdateDTO.PrimerApellido,
                SegundoApellido = personaUpdateDTO.SegundoApellido,
                Edad = personaUpdateDTO.Edad,
                CorreoElectronico = personaUpdateDTO.CorreoElectronico,
                Contrasenia = personaUpdateDTO.Contrasenia,
                Ubicacion = personaUpdateDTO.Ubicacion
            };

            (bool, string) resultado = await gestionarPersonaBW.actualizarPersona(await PersonaDTOMapper.DTOtoPersona(personaDTO));
            var respuesta = new RespuestaDTO
            {
                Exito = resultado.Item1,
                Mensaje = resultado.Item2
            };
            return Ok(respuesta);
        }
        [HttpPost]
        [Route("BuscarPersona")]
        public async Task<PersonaDTO> BuscarPersona(Token token)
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

            (bool exito, Persona persona) = await gestionarPersonaBW.buscarPersona(idPersona);

            if (!exito)
            {
                throw new Exception("No se encontró la persona.");
            }

            return new PersonaDTO
            {
                IDPersona = persona.IDPersona,
                Nombre = persona.Nombre,
                PrimerApellido = persona.PrimerApellido,
                SegundoApellido = persona.SegundoApellido,
                CorreoElectronico = persona.CorreoElectronico,
                Edad = persona.Edad,
                Ubicacion = persona.Ubicacion
            };
        }

        private string GenerarTokenJWT(int userId, string email)
        {
            var claims = new List<Claim>
    {
        new Claim(ClaimTypes.NameIdentifier, userId.ToString()),
        new Claim(ClaimTypes.Email, email)
    };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(AppSettings.JwtKey));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: AppSettings.Issuer,
                audience: AppSettings.Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddHours(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

    }
}

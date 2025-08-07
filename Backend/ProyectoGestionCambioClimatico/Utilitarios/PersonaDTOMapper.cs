using ProyectoGestionCambioClimatico.API.DTOs;
using ProyectoGestionCambioClimatico.BC.Modelos;

namespace ProyectoGestionCambioClimatico.API.Utilitarios
{
    public class PersonaDTOMapper
    {

        public static async Task<Persona> DTOtoPersona(PersonaDTO personaDTO)
        {
            return new Persona
            {
                IDPersona = personaDTO.IDPersona,
                Nombre = personaDTO.Nombre,
                PrimerApellido = personaDTO.PrimerApellido,
                SegundoApellido = personaDTO.SegundoApellido,
                Edad = personaDTO.Edad,
                Contrasenia = personaDTO.Contrasenia,
                CorreoElectronico = personaDTO.CorreoElectronico,
                Ubicacion = personaDTO.Ubicacion,
            };
        }
        public static async Task<PersonaDTO> PersonaToDTO(Persona persona)
        {
            return new PersonaDTO
            {
                IDPersona = persona.IDPersona,
                Nombre = persona.Nombre,
                PrimerApellido = persona.PrimerApellido,
                SegundoApellido = persona.SegundoApellido,
                Edad = persona.Edad,
                Contrasenia = persona.Contrasenia,
                CorreoElectronico = persona.CorreoElectronico,
                Ubicacion = persona.Ubicacion,
            };

            }
    }
}

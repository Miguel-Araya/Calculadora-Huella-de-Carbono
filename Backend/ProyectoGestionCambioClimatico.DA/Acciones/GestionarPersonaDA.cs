using ProyectoGestionCambioClimatico.BC.Modelos;
using ProyectoGestionCambioClimatico.BW.Interfaces.DA;
using ProyectoGestionCambioClimatico.DA.Contexto;
using BCrypt.Net;
using Microsoft.EntityFrameworkCore;
using ProyectoGestionCambioClimatico.DA.Entidades;

namespace ProyectoGestionCambioClimatico.DA.Acciones
{
    public class GestionarPersonaDA : IGestionarPersonaDA
    {
        private readonly CambioClimaticoContexto contexto;
        public GestionarPersonaDA(CambioClimaticoContexto contexto)
        {
            this.contexto = contexto;
        }

        public async Task<(bool, string)> actualizarPersona(Persona persona)
        {
            var personaDA = await contexto.personaDAs.FirstOrDefaultAsync(p => p.IDPersona == persona.IDPersona);
            if (personaDA == null)
            {
                return (false, "La persona no existe");
            }

            // Si el correo es diferente, verificar que no esté en uso
            if (personaDA.CorreoElectronico != persona.CorreoElectronico)
            {
                bool correoExiste = await contexto.personaDAs.AnyAsync(p => p.CorreoElectronico == persona.CorreoElectronico);
                if (correoExiste)
                {
                    return (false, "El correo no puede ser asociado a esta cuenta debido a que ya se encuentra en el sistema.");
                }
            }

            // Actualizar datos
            personaDA.Nombre = persona.Nombre;
            personaDA.PrimerApellido = persona.PrimerApellido;
            personaDA.SegundoApellido = persona.SegundoApellido;
            personaDA.Ubicacion = persona.Ubicacion;
            personaDA.CorreoElectronico = persona.CorreoElectronico;
            personaDA.Edad = persona.Edad;
            personaDA.Contrasenia = EncriptarContrasenia(persona.Contrasenia);

            return await contexto.SaveChangesAsync() > 0
                ? (true, "Actualizado correctamente")
                : (false, "Error al actualizar");
        }

        public Task<(bool, string)> eliminarPersona(int IDPersona)
        {
            throw new NotImplementedException();
        }

        public async Task<(bool, string)> registrarPersona(Persona persona)
        {
            PersonaDA personaDA = await this.contexto.personaDAs.FirstOrDefaultAsync(p => p.CorreoElectronico == persona.CorreoElectronico);

            if (personaDA != null)
            {
                return (false, "El correo no puede ser asociado a esta cuenta debido a que ya se encuentra en el sistema.");
            }

            string contraseniaHash = EncriptarContrasenia(persona.Contrasenia);
            Entidades.PersonaDA personaDAf = new Entidades.PersonaDA()
            {
                Nombre = persona.Nombre,
                PrimerApellido = persona.PrimerApellido,
                SegundoApellido = persona.SegundoApellido,
                Contrasenia = contraseniaHash,
                CorreoElectronico = persona.CorreoElectronico,
                Edad = persona.Edad,
                Ubicacion = persona.Ubicacion,
            };
            contexto.personaDAs.Add(personaDAf);
            return (await contexto.SaveChangesAsync()>0,"Registro Correcto" );
        }

          async Task<(bool, Persona)> IGestionarPersonaDA.buscarPersona(int IDPersona)
            {
            PersonaDA personaDAp = await this.contexto.personaDAs.FirstOrDefaultAsync(p => p.IDPersona == IDPersona);
            if (personaDAp == null)
            {
                return (false, new Persona { });
            }
            Persona persona = new Persona
            {
                IDPersona = personaDAp.IDPersona,
                Nombre = personaDAp.Nombre,
                PrimerApellido = personaDAp.PrimerApellido,
                SegundoApellido = personaDAp.SegundoApellido,
                Ubicacion = personaDAp.Ubicacion,
                CorreoElectronico = personaDAp.CorreoElectronico,
                Edad= personaDAp.Edad
            };
            return (true, persona);

        }

          async Task<(bool, int)> IGestionarPersonaDA.IniciarSesionPersona(string correo, string contrasenia)
        {
            var persona = await contexto.personaDAs
       .FirstOrDefaultAsync(p => p.CorreoElectronico == correo);

            if (persona == null || !VerificarContrasenia(contrasenia, persona.Contrasenia))
            {
                return (false, 0); // Usuario no encontrado o contraseña incorrecta
            }

            return (true, persona.IDPersona); // Retorna true y el ID del usuario
        }

        private string EncriptarContrasenia(string contrasenia)
        {
            return BCrypt.Net.BCrypt.HashPassword(contrasenia);
        }
        private bool VerificarContrasenia(string contraseniaIngresada, string hashAlmacenado)
        {
            return BCrypt.Net.BCrypt.Verify(contraseniaIngresada, hashAlmacenado);
        }
    }
}

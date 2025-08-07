using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BC.Modelos
{
    public class Persona
    {
        
        public int IDPersona { get; set; }
        public string? Nombre {  get; set; }
        public string? PrimerApellido { get; set; }
        public string? SegundoApellido { get; set; }
        public string? CorreoElectronico {  get; set; }
        public DateTime Edad {  get; set; }
        public string? Contrasenia { get; set; }
        public string? Ubicacion { get; set; }
    }
}

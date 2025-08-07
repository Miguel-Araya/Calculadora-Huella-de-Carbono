namespace ProyectoGestionCambioClimatico.API.DTOs
{
    public class PersonaUpdateDTO
    {
        public string? token { get; set; }
        public string? Nombre { get; set; }
        public string? PrimerApellido { get; set; }
        public string? SegundoApellido { get; set; }
        public string? CorreoElectronico { get; set; }
        public DateTime Edad { get; set; }
        public string? Contrasenia { get; set; }
        public string? Ubicacion { get; set; }
    }
}

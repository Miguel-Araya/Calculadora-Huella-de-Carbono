namespace ProyectoGestionCambioClimatico.API.DTOs
{
    public class ResultadoTokenDTO
    {

        public int IDResultado { get; set; }
        public double ResultadoEnergia { get; set; }
        public double ResultadoConsumo { get; set; }
        public double ResultadoResiduos { get; set; }
        public double ResultadoFinal { get; set; }
        public DateTime FechaResultado { get; set; }
        public string token { get; set; }
    }
}

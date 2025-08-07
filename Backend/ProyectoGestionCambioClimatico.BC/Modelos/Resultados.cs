using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.BC.Modelos
{
    public class Resultados
    {
        public int IDPersona {  get; set; }
        public int IDResultado { get; set; }
        public double ResultadoEnergia { get; set; }
        public double ResultadoConsumo { get; set; }
        public double ResultadoResiduos { get; set; }
        public double ResultadoFinal {  get; set; }
        public DateTime FechaResultado { get; set; }
       
    }
}

using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.DA.Entidades
{
    public class ResultadosDA
    {
       
    
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int IDResultado { get; set; }
        public double ResultadoEnergia { get; set; }
        public double ResultadoConsumo { get; set; }
        public double ResultadoResiduos { get; set; }
        public double ResultadoFinal { get; set; }
        public DateTime FechaResultado { get; set; }
        public int IDPersona { get; set; }
        [ForeignKey("IDPersona")]
        public virtual PersonaDA PersonaDA { get; set; }
    }
}

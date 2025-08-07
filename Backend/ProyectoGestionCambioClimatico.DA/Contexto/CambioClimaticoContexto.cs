using Microsoft.EntityFrameworkCore;
using ProyectoGestionCambioClimatico.DA.Entidades;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ProyectoGestionCambioClimatico.DA.Contexto
{
    public class CambioClimaticoContexto:DbContext
    {
        public CambioClimaticoContexto(DbContextOptions<CambioClimaticoContexto> options) : base(options)
        {
        }
        public DbSet<PersonaDA> personaDAs { get; set; }
        public DbSet<ResultadosDA> resultadosDAs { get;set; }
    }
}

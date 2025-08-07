using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProyectoGestionCambioClimatico.DA.Migrations
{
    /// <inheritdoc />
    public partial class initDB : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "personaDAs",
                columns: table => new
                {
                    IDPersona = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Nombre = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    PrimerApellido = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    SegundoApellido = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    CorreoElectronico = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Edad = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Contrasenia = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Ubicacion = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_personaDAs", x => x.IDPersona);
                });

            migrationBuilder.CreateTable(
                name: "resultadosDAs",
                columns: table => new
                {
                    IDResultado = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ResultadoEnergia = table.Column<double>(type: "float", nullable: false),
                    ResultadoConsumo = table.Column<double>(type: "float", nullable: false),
                    ResultadoResiduos = table.Column<double>(type: "float", nullable: false),
                    ResultadoFinal = table.Column<double>(type: "float", nullable: false),
                    FechaResultado = table.Column<DateTime>(type: "datetime2", nullable: false),
                    IDPersona = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_resultadosDAs", x => x.IDResultado);
                    table.ForeignKey(
                        name: "FK_resultadosDAs_personaDAs_IDPersona",
                        column: x => x.IDPersona,
                        principalTable: "personaDAs",
                        principalColumn: "IDPersona",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_resultadosDAs_IDPersona",
                table: "resultadosDAs",
                column: "IDPersona");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "resultadosDAs");

            migrationBuilder.DropTable(
                name: "personaDAs");
        }
    }
}

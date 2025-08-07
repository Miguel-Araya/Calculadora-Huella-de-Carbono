using Microsoft.EntityFrameworkCore;
using ProyectoGestionCambioClimatico.BW.CU;
using ProyectoGestionCambioClimatico.BW.Interfaces.BW;
using ProyectoGestionCambioClimatico.BW.Interfaces.DA;
using ProyectoGestionCambioClimatico.DA.Acciones;
using ProyectoGestionCambioClimatico.DA.Contexto;
using ProyectoGestionCambioClimatico.API.Configuracion;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddTransient<IGestionarPersonaBW, GestionarPersonaBW>();
builder.Services.AddTransient<IGestionarResultadosDA, GestionarResultadosDA>();
builder.Services.AddTransient<IGestionarPersonaDA, GestionarPersonaDA>();
builder.Services.AddTransient<IGestionarResultadosBW, GestionarResultadoBW>();

builder.Services.AddDbContext<CambioClimaticoContexto>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("connection"));
});

AppSettings.JwtKey = builder.Configuration["JwtSettings:Key"];
AppSettings.Issuer = builder.Configuration["JwtSettings:Issuer"];
AppSettings.Audience = builder.Configuration["JwtSettings:Audience"];

var app = builder.Build();

app.UseCors("AllowOrigin");
app.UseCors(options =>
{
    options.AllowAnyOrigin();
    options.AllowAnyMethod();
    options.AllowAnyHeader();
});
// Configure the HTTP request pipeline.
//if (app.Environment.IsDevelopment())
//{
    app.UseSwagger();
    app.UseSwaggerUI();
//}

//Console.WriteLine(builder.Configuration.);

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();

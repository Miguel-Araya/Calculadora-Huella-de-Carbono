## Características

- Registro e inicio de sesión con autenticación JWT
- Formulario interactivo para calcular la huella de carbono
- Cálculo automático con retroalimentación personalizada (Google Gemini)
- Historial de resultados con comparación
- Estimación del impacto: Bajo, Medio o Alto

## Tecnologías

- React, TypeScript, Vite
- ASP.NET Core 8, Entity Framework, JWT
- Google Gemini API
- SQL Server

## Configuración Requerida

### Backend (`appsettings.Development.json`)

Para utilizar JWT, se requiere la siguiente configuración en un archivo `appsettings.Development.json`:

```json
{
  "JwtSettings": {
    "Key": "your-secret-key-here",
    "Issuer": "your-app-name",
    "Audience": "your-app-name"
  }
}
```

---

### Frontend (`.env`)

Crear un archivo `.env` en el proyecto del frontend con las siguientes variables:

```env
VITE_BASE_URL=http://localhost:5000
VITE_API_KEY_GEMINI=your-gemini-api-key
```


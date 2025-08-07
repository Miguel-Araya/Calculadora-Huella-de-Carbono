const baseURL:string = import.meta.env.VITE_BASE_URL;
const apiKey1: string = import.meta.env.VITE_API_KEY_GEMINI;

const AppSettings = Object.freeze({
    login: `${baseURL}/Persona/IniciarSesion`
    ,history: `${baseURL}/Resultados/FiltrarResultados`
    ,register: `${baseURL}/Persona/RegistrarPersona`
    ,sendResults: `${baseURL}/Resultados/RegistrarResultados`
    ,apiKey1: `${apiKey1}`
    ,findUser: `${baseURL}/Persona/BuscarPersona`
    ,updateUser:`${baseURL}/Persona/ActualizarPersona`
});

export default AppSettings;
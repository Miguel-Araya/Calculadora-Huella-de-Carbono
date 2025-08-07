import { useState, useContext } from "react"; // ← Agregar useContext aquí
import { Link, useLocation } from "wouter";
import { FaLeaf, FaBars, FaTimes } from "react-icons/fa";
import { AuthContext } from "../Pages/AuthContext"; // Asegúrate de que la ruta sea correcta

function NavBar() {
    const authContext = useContext(AuthContext); // ← Asegurar que el contexto no sea null antes de usarlo
    const [menuOpen, setMenuOpen] = useState(false);
    const [, navigate] = useLocation();

    if (!authContext) {
        return null; 
    }

    const { isAuthenticated, logout } = authContext;

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const handleLogout = () => {
        logout();
        localStorage.clear();
        navigate("/login");
    };

    return (
        <nav className="bg-green-700 text-white py-4 shadow-md">
            <div className="flex items-center justify-between w-full max-w-7xl px-6 mx-auto">
                <div className="flex items-center space-x-2">
                    <FaLeaf className="text-2xl" />
                    <span className="font-bold text-xl">Huella de Carbono</span>
                </div>

                <div className="hidden lg:flex space-x-6">
                    <Link href="/" className="hover:text-green-200">Inicio</Link>
                    <Link href="/historial" className="hover:text-green-200">Historial</Link>
                    <Link href="/update" className="hover:text-green-200">Actualizar Datos</Link>
                </div>

                <div className="hidden lg:flex items-center space-x-4">
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="px-4 py-2 bg-white text-green-700 rounded-md hover:bg-green-100">
                            Cerrar sesión
                        </button>
                    ) : (
                        <>
                            <Link href="/login" className="px-4 py-2 bg-white text-green-700 rounded-md hover:bg-green-100">
                                Iniciar sesión
                            </Link>
                            <Link href="/register" className="hover:text-green-200">Registrarse</Link>
                        </>
                    )}
                </div>

                <button className="lg:hidden" onClick={toggleMenu}>
                    {menuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                </button>
            </div>

            {menuOpen && (
                <div className="lg:hidden bg-green-800 mt-2 space-y-2 p-4">
                    <Link href="/" className="block hover:text-green-200">Inicio</Link>
                    <Link href="/historial" className="block hover:text-green-200">Historial</Link>
                    <Link href="/update" className="block hover:text-green-200">Actualizar Datos</Link>
                    <hr className="border-green-600" />
                    {isAuthenticated ? (
                        <button onClick={handleLogout} className="block w-full text-left hover:text-green-200">
                            Cerrar sesión
                        </button>
                    ) : (
                        <>
                            <Link href="/login" className="block hover:text-green-200">Iniciar sesión</Link>
                            <Link href="/register" className="block hover:text-green-200">Registrarse</Link>
                        </>
                    )}
                </div>
            )}
        </nav>
    );
}

export default NavBar;

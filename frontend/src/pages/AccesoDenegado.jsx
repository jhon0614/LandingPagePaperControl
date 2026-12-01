import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { obtenerToken } from "../services/api";
import "../styles/AuthLayout.css";

const PANELES_POR_ROL = {
    ADMINISTRADOR: "/admin",
    VENDEDOR: "/vendedor",
    DUENO: "/dueno",
};

function AccesoDenegado() {
    let usuario = null;

    try {
        usuario = JSON.parse(localStorage.getItem("usuario"));
    } catch {
        // Sin datos válidos, ofrecer el acceso al sistema.
    }

    const panel = obtenerToken() && PANELES_POR_ROL[usuario?.rol];

    return (
        <main className="auth-page">
        <section className="auth-card">

            <div className="auth-logo">
            <Logo />
            </div>

            <div className="auth-header">

            <div className="auth-error-code">
                403
            </div>

            <h2 className="auth-error-title">
                Acceso denegado
            </h2>
                
            <p>
                No tienes permisos para acceder a esta página.
                <br />
                <br />
                Contacta al administrador si consideras que esto es un error.
            </p>

            </div>

            <Link to={panel || "/login"} replace>
            <button className="auth-button">
                {panel ? "Volver a mi panel" : "Iniciar sesión"}
            </button>
            </Link>

        </section>
        </main>
    );
    }

export default AccesoDenegado;

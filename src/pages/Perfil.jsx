import SEO from "../components/SEO";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Perfil() {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleCerrarSesion = async () => {
    setError("");
    setCargando(true);

    try {
      await cerrarSesion();
      navigate("/", { replace: true });
    } catch (error) {
      console.error(error);
      setError("No se pudo cerrar la sesión.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="auth-contenedor">
      <SEO
        titulo="Mi perfil"
        descripcion="Consultá los datos de tu cuenta de Papel & Sueños."
        privado
      />
      <div className="auth-tarjeta">

        <span className="auth-icono" aria-hidden="true">
          🌷
        </span>

        <h2>Mi perfil</h2>

        <p>¡Gracias por ser parte de Papel & Sueños!</p>

        <div className="perfil-datos">
          <p>
            <strong>Correo electrónico</strong>
          </p>

          <p>{usuario?.email}</p>

          <p>
            <strong>Estado de la sesión</strong>
          </p>

          <span className="perfil-activo">
            ✓ Sesión activa
          </span>
        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="perfil-acciones">

          <Link
            to="/productos"
            className="perfil-boton"
          >
            Seguir comprando
          </Link>

          <button
            type="button"
            onClick={handleCerrarSesion}
            disabled={cargando}
          >
            {cargando ? "Cerrando sesión..." : "Cerrar sesión"}
          </button>

        </div>
      </div>
    </section>
  );
}

export default Perfil;


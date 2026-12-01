import SEO from "../components/SEO";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Login() {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      await iniciarSesion(email.trim(), password);
      navigate("/perfil");
    } catch (error) {
      console.error(error);

      if (error.code === "auth/too-many-requests") {
        setError("Demasiados intentos. Intentá más tarde.");
      } else if (error.code === "auth/network-request-failed") {
        setError("Revisá tu conexión a Internet.");
      } else {
        setError("No se pudo iniciar sesión. Revisá tu correo y contraseña.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="auth-contenedor">
      <SEO
        titulo="Iniciar sesión"
        descripcion="Ingresá a tu cuenta de Papel & Sueños."
        privado
      />
      <div className="auth-tarjeta">
        <span className="auth-icono" aria-hidden="true">🌸</span>

        <h2>¡Bienvenido!</h2>

        <p>Ingresá a tu cuenta de Papel & Sueños.</p>

        <form onSubmit={handleSubmit} className="auth-formulario">

          <label htmlFor="login-email">
            Correo electrónico
          </label>

          <input
            id="login-email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="login-password">
            Contraseña
          </label>

          <input
            id="login-password"
            type="password"
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>

        </form>

        <p className="auth-enlace">
          ¿No tenés cuenta?{" "}
          <Link to="/registro">Registrate</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;


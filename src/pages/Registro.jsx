import SEO from "../components/SEO";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setCargando(true);

    try {
      await registrar(email.trim(), password);
      navigate("/perfil");
    } catch (error) {
      console.error(error);

      if (error.code === "auth/email-already-in-use") {
        setError("Este correo electrónico ya está registrado.");
      } else if (error.code === "auth/invalid-email") {
        setError("El correo electrónico no es válido.");
      } else if (error.code === "auth/weak-password") {
        setError("Elegí una contraseña más segura.");
      } else if (error.code === "auth/network-request-failed") {
        setError("Revisá tu conexión a Internet.");
      } else {
        setError("No se pudo crear la cuenta. Intentá nuevamente.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="auth-contenedor">
      <SEO
        titulo="Crear cuenta"
        descripcion="Registrate en Papel & Sueños."
        privado
      />
      <div className="auth-tarjeta">
        <span className="auth-icono" aria-hidden="true">📚</span>

        <h2>Creá tu cuenta</h2>

        <p>Sumate a nuestro mundo de creatividad.</p>

        <form onSubmit={handleSubmit} className="auth-formulario">

          <label htmlFor="registro-email">
            Correo electrónico
          </label>

          <input
            id="registro-email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="registro-password">
            Contraseña
          </label>

          <input
            id="registro-password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            minLength={6}
            required
          />

          <label htmlFor="confirmar-password">
            Confirmar contraseña
          </label>

          <input
            id="confirmar-password"
            type="password"
            placeholder="Repetí tu contraseña"
            value={confirmarPassword}
            onChange={(e) => setConfirmarPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" disabled={cargando}>
            {cargando ? "Creando cuenta..." : "Crear cuenta"}
          </button>

        </form>

        <p className="auth-enlace">
          ¿Ya tenés cuenta?{" "}
          <Link to="/login">Iniciá sesión</Link>
        </p>
      </div>
    </section>
  );
}

export default Registro;


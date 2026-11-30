
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RutaProtegida({ children }) {
  const { usuario, cargandoAuth } = useAuth();

  if (cargandoAuth) {
    return (
      <p role="status">
        Verificando sesión... 🌸
      </p>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default RutaProtegida;

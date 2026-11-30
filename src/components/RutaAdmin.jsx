
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RutaAdmin({ children }) {
  const { usuario, cargandoAuth, esAdmin } = useAuth();

  if (cargandoAuth) {
    return (
      <p role="status">
        Verificando permisos... 🌸
      </p>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (!esAdmin) {
    return <Navigate to="/perfil" replace />;
  }

  return children;
}

export default RutaAdmin;

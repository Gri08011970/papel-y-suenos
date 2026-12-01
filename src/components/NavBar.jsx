
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useAuth } from "../context/useAuth";

function NavBar() {
  const { usuario, cargandoAuth, esAdmin } = useAuth();

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <Link to="/">Inicio</Link>

      <Link to="/productos">Productos</Link>

      <Link to="/nosotros">Nosotros</Link>

      <Link to="/carrito">
        <CartWidget />
      </Link>

      {!cargandoAuth && (
        usuario ? (
          <>
            <Link to="/perfil">
              👤 Mi perfil
            </Link>

            {esAdmin && (
              <>
                <Link to="/admin">
                  ⚙️ Administración
                </Link>

                <Link to="/admin/cupones">
                  🎟️ Cupones
                </Link>
              </>
            )}
          </>
        ) : (
          <>
            <Link to="/login">
              Iniciar sesión
            </Link>

            <Link to="/registro">
              Registrarse
            </Link>
          </>
        )
      )}
    </nav>
  );
}

export default NavBar;

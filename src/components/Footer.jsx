
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h2>📚 Papel & Sueños</h2>

      <p>
        Librería y papelería creativa.
        Un espacio para imaginar, crear y soñar.
      </p>

      <p>
        🌸 Pequeños detalles, grandes inspiraciones.
      </p>

      <Link to="/nosotros" className="footer-enlace">
        Conocé nuestro equipo ♡
      </Link>

      <p className="footer-copy">
        © 2026 Papel & Sueños. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export default Footer;

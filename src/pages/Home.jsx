import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";

function Home() {
  const navigate = useNavigate();

  return (
    <main className="bienvenida">
      <SEO
        titulo="Inicio"
        descripcion="Papel & Sueños, tu librería online. Descubrí un mundo de colores, ideas y creatividad."
      />

      <h2>Bienvenidos a nuestra librería online</h2>

      <p>Un mundo de colores, ideas y creatividad.</p>

      <p>
        Descubrí nuestros cuadernos, lápices,
        agendas y artículos de papelería.
      </p>

      <button
        type="button"
        onClick={() => navigate("/productos")}
      >
        Ver productos
      </button>
    </main>
  );
}

export default Home;
import { useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import ItemListContainer from "./ItemListContainer";

function Home() {
  const navigate = useNavigate();
  return (
    <>
      <SEO titulo="Inicio" descripcion="Papel & Sueños, tu librería online. Descubrí un mundo de colores, ideas y creatividad." />
      <main className="bienvenida">
        <h2>Bienvenidos a nuestra librería online</h2>
        <p>Un mundo de colores, ideas y creatividad.</p>
        <p>Descubrí nuestros cuadernos, lápices, agendas y artículos de papelería.</p>
        <button type="button" onClick={() => navigate("/productos")}>Ver productos</button>
      </main>
      <ItemListContainer soloOfertas />
    </>
  );
}
export default Home;

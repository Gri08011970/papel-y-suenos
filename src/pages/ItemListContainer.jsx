import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";
import Item from "../components/Item";
import { Container, Row, Col } from "react-bootstrap";
import SEO from "../components/SEO";
import styled from "styled-components";
import { FaSearch, FaFilter } from "react-icons/fa";

const TituloCatalogo = styled.h2`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const PRODUCTOS_POR_PAGINA = 3;

function normalizarTexto(texto) {
  return String(texto ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function ItemListContainer({ soloOfertas = false }) {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("");
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const referencia = collection(db, "productos");
        const resultado = await getDocs(soloOfertas ? query(referencia, where("oferta", "==", true)) : referencia);

        const datos = resultado.docs.map((documento) => ({
          ...documento.data(),
          firestoreId: documento.id,
          id: documento.id,
        }));

        setProductos(datos);
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setError("No se pudieron cargar los productos.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, [soloOfertas]);

  // Categorías disponibles
  const categorias = [
    ...new Set(productos.map((producto) => producto.categoria)),
  ]
    .filter(Boolean)
    .sort();

  // Búsqueda y filtrado
  const productosFiltrados = productos.filter((producto) => {
    const texto = normalizarTexto(busqueda);

    const coincideBusqueda =
      normalizarTexto(producto.nombre).includes(texto) ||
      normalizarTexto(producto.categoria).includes(texto);

    const coincideCategoria =
      categoria === "" || producto.categoria === categoria;

    return coincideBusqueda && coincideCategoria;
  });

  // Paginación
  const totalPaginas = Math.ceil(
    productosFiltrados.length / PRODUCTOS_POR_PAGINA,
  );

  const inicio = (pagina - 1) * PRODUCTOS_POR_PAGINA;

  const productosVisibles = productosFiltrados.slice(
    inicio,
    inicio + PRODUCTOS_POR_PAGINA,
  );

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("");
    setPagina(1);
  };

  if (cargando) {
    return (
      <div className="catalogo-cargando" role="status">
        <div className="spinner-catalogo" aria-hidden="true"></div>
        <p>Cargando productos... 🌸</p>
      </div>
    );
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <section className="catalogo">
      {!soloOfertas && <SEO
  titulo="Productos"
  descripcion="Descubrí nuestra colección de cuadernos, agendas, lapiceras y accesorios de papelería creativa."
/>}

      <TituloCatalogo>{soloOfertas ? "🌸 Ofertas especiales" : "🌸 Nuestros productos"}</TituloCatalogo>
      <p>Descubrí nuestra colección de papelería creativa.</p>

      <div className="catalogo-filtros">
        <div className="filtro-campo">
          <label htmlFor="buscar-producto">
            <FaSearch aria-hidden="true" /> Buscar productos
          </label>

          <input
            id="buscar-producto"
            type="search"
            placeholder="🔍 ¿Qué estás buscando?"
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
          />
        </div>

        <div className="filtro-campo">
          <label htmlFor="filtro-categoria">
            <FaFilter aria-hidden="true" /> Categoría
          </label>
          <select
            id="filtro-categoria"
            value={categoria}
            onChange={(e) => {
              setCategoria(e.target.value);
              setPagina(1);
            }}
          >
            <option value="">Todas las categorías</option>

            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="btn-limpiar-filtros"
          onClick={limpiarFiltros}
        >
          Limpiar filtros
        </button>
      </div>

      <p className="catalogo-resultados" aria-live="polite">
        {productosFiltrados.length}{" "}
        {productosFiltrados.length === 1
          ? "producto encontrado"
          : "productos encontrados"}
      </p>

      {productosFiltrados.length === 0 ? (
        <div className="catalogo-vacio">
          <span aria-hidden="true">🌷</span>

          <h3>No encontramos productos</h3>

          <p>{soloOfertas && productos.length === 0 ? "Pronto tendremos nuevas ofertas." : "Probá con otra búsqueda o categoría."}</p>

          <button type="button" onClick={limpiarFiltros}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <Container fluid className="px-0">
          <Row className="g-4 justify-content-center">
            {productosVisibles.map((producto) => (
              <Col
                key={producto.firestoreId}
                xs={12}
                sm={6}
                lg={4}
                className="d-flex flex-column"
              >
                <Item producto={producto} />
              </Col>
            ))}
          </Row>
        </Container>
      )}

      {totalPaginas > 1 && (
        <nav
          className="catalogo-paginacion"
          aria-label="Paginación de productos"
        >
          <button
            type="button"
            disabled={pagina === 1}
            onClick={() => setPagina(pagina - 1)}
          >
            ← Anterior
          </button>

          {Array.from({ length: totalPaginas }, (_, indice) => indice + 1).map(
            (numero) => (
              <button
                type="button"
                key={numero}
                className={pagina === numero ? "pagina-activa" : ""}
                aria-current={pagina === numero ? "page" : undefined}
                aria-label={`Página ${numero}`}
                onClick={() => setPagina(numero)}
              >
                {numero}
              </button>
            ),
          )}

          <button
            type="button"
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
          >
            Siguiente →
          </button>
        </nav>
      )}
    </section>
  );
}

export default ItemListContainer;

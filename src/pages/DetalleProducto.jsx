import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import ItemCount from "../components/ItemCount";
import SEO from "../components/SEO";

function DetalleProducto() {
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    const cargarProducto = async () => {
      setCargando(true);
      setError("");
      setProducto(null);

      try {
        const referencia = doc(db, "productos", id);
        const resultado = await getDoc(referencia);

        if (!activo) return;

        if (resultado.exists()) {
          setProducto({
            ...resultado.data(),
            firestoreId: resultado.id,
          });
        } else {
          setProducto(null);
        }
      } catch (error) {
        console.error("Error al cargar producto:", error);

        if (activo) {
          setError("No se pudo cargar el producto.");
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    cargarProducto();

    return () => {
      activo = false;
    };
  }, [id]);

  if (cargando) {
    return (
      <>
        <SEO
          titulo="Cargando producto"
          descripcion="Consultando nuestro catálogo."
          privado
        />
        <p role="status">Cargando producto... 🌸</p>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SEO
          titulo="Error"
          descripcion="No se pudo cargar el producto."
          privado
        />
        <p role="alert">{error}</p>
      </>
    );
  }

  if (!producto) {
    return (
      <>
        <SEO
          titulo="Producto no encontrado"
          descripcion="El producto solicitado no está disponible."
          privado
        />
        <p>Producto no encontrado.</p>
      </>
    );
  }

  return (
    <section className="detalle-producto">
      <SEO titulo={producto.nombre} descripcion={producto.descripcion} />

      <h2>🌸 {producto.nombre}</h2>

      <img src={producto.imagen} alt={producto.nombre} />

      <p>{producto.descripcion}</p>

      <h3>${producto.precio.toLocaleString("es-AR")}</h3>

      <p>Stock disponible: {producto.stock}</p>

      <ItemCount producto={producto} />
    </section>
  );
}

export default DetalleProducto;
